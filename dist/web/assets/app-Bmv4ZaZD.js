import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { A as init_solid, D as createSignal, N as onCleanup, P as onMount, S as createContext, T as createRenderEffect, V as useContext, _ as Show, a as init_web, d as template, f as use, i as delegateEvents, j as mergeProps, l as setAttribute, m as For, n as addEventListener, o as insert, s as memo, u as setStyleProperty, w as createMemo, x as createComponent } from "./vendor-D7lNP0Wm.js";
import { a as init_types, f as stringType, l as objectType } from "./vendor-CEhkXK6P.js";
import { F as identityListSchema, t as init_src } from "./app-C6y1M7Wy.js";
import { At as accountStateSchema, B as costTemplateOpenedSchema, Dt as ACCOUNT_SIGN_IN_PATH, Et as ACCOUNT_PATH, F as azureCostStackName, H as isCostKmsKeyArn, I as azureSetupActions, L as costOperationAcceptedSchema, N as AZURE_NEW_EXPORT, Ot as ACCOUNT_SIGN_OUT_PATH, P as azureCostResourceNames, R as costScheduleEditRequestSchema, U as costSourcesResponseSchema, at as COST_SETUP_LOGIN_PATH, ct as COST_SOURCES_REQUEST_TIMEOUT_MS, dt as costOperationPath, et as COST_SETUP_AZURE_CONFIRM_PATH, ft as costPreparationTemplateOpenPath, ht as costSourceSchedulePath, it as COST_SETUP_DISCOVER_PATH, j as costOperationResponseSchema, l as IDENTITY_APPROVE_PATH, mt as costSourceDisablePath, nt as COST_SETUP_AZURE_TEMPLATE_OPEN_PATH, ot as COST_SETUP_PREPARE_PATH, pt as costSourceCheckPath, rt as COST_SETUP_CONFIRM_PATH, st as COST_SOURCES_PATH, tt as COST_SETUP_AZURE_DISCOVER_PATH, ut as costOperationCancelPath, z as costSetupSelectionSchema } from "./app-NWKEtUjW.js";
import { Dt as init_components, It as init_icons, Mt as ChevronDownIcon, Rt as init_daemon, Tt as Progress, _t as Alert, xt as CopyIcon, yt as Button, zt as sendRequest } from "./app-B-t3wpHq.js";
import { b as accountRegistrationCompletion, x as accountSnapshot, y as acceptAccount } from "./app-3Im8EZtl.js";
import { c as init_workspace_context, l as useWorkspace } from "./app-Bs-poPQY.js";
// src/account-context.tsx
function createAccountActions() {
	const [observation, setObservation] = createSignal({ kind: "loading" });
	const state = () => accountSnapshot(observation());
	const registered = () => accountRegistrationCompletion(observation());
	const unavailable = () => observation().kind === "unavailable";
	const [commandError, setCommandError] = createSignal();
	const error = () => {
		const observed = observation();
		return observed.kind === "unavailable" ? observed.message : commandError();
	};
	const accept = (next) => setObservation((previous) => acceptAccount(previous, next));
	const [starting, setStarting] = createSignal(false);
	const [admittedOperation, setAdmittedOperation] = createSignal();
	const [busy, setBusy] = createSignal(false);
	const [dismissedProblem, setDismissedProblem] = createSignal();
	let alive = true;
	let commandEpoch = 0;
	let readSequence = 0;
	let pollInFlight = false;
	let startFinished = Promise.resolve();
	const read = async () => {
		const epoch = commandEpoch;
		const sequence = ++readSequence;
		const result = await sendRequest({
			method: "GET",
			path: ACCOUNT_PATH,
			schema: accountStateSchema,
			attempted: "read account connection"
		});
		if (!alive || epoch !== commandEpoch || sequence !== readSequence) return;
		if (result.ok) {
			accept(result.value);
			setAdmittedOperation(void 0);
		} else setObservation((previous) => ({
			kind: "unavailable",
			snapshot: accountSnapshot(previous),
			message: result.error.message
		}));
	};
	const [pollTick, setPollTick] = createSignal(0);
	const observe = () => {
		if (document.visibilityState === "hidden") return;
		setPollTick((value) => value + 1);
		if (pollInFlight) return;
		pollInFlight = true;
		read().finally(() => {
			pollInFlight = false;
		});
	};
	onMount(() => {
		observe();
		window.addEventListener("focus", observe);
		document.addEventListener("visibilitychange", observe);
	});
	const interval = setInterval(observe, 1500);
	onCleanup(() => {
		alive = false;
		clearInterval(interval);
		window.removeEventListener("focus", observe);
		document.removeEventListener("visibilitychange", observe);
	});
	const start = () => {
		if (starting() || busy()) return;
		const epoch = ++commandEpoch;
		setDismissedProblem(void 0);
		setStarting(true);
		setCommandError(void 0);
		startFinished = (async () => {
			const result = await sendRequest({
				method: "POST",
				path: ACCOUNT_SIGN_IN_PATH,
				schema: objectType({ operationId: stringType() }),
				timeoutMs: 2e4,
				attempted: "connect an account"
			});
			if (!alive) return;
			if (result.ok) setAdmittedOperation(result.value.operationId);
			setStarting(false);
			if (epoch !== commandEpoch) return;
			read().then(() => {
				if (alive && epoch === commandEpoch && !result.ok) setCommandError(result.error.message);
			});
		})();
	};
	const action = async (kind) => {
		if (busy()) return;
		commandEpoch += 1;
		setDismissedProblem(void 0);
		setBusy(true);
		setCommandError(void 0);
		if (kind === "cancel") await startFinished;
		const result = await sendRequest({
			method: kind === "cancel" ? "DELETE" : "POST",
			path: kind === "cancel" ? ACCOUNT_SIGN_IN_PATH : ACCOUNT_SIGN_OUT_PATH,
			schema: accountStateSchema,
			attempted: kind === "cancel" ? "cancel connection" : "sign out"
		});
		if (!alive) return;
		if (result.ok) {
			accept(result.value);
			setAdmittedOperation(void 0);
		}
		await read();
		if (!result.ok) setCommandError(result.error.message);
		setBusy(false);
	};
	const pending = () => starting() || admittedOperation() !== void 0 || state()?.pending != null;
	return {
		state,
		registered,
		unavailable,
		commandError,
		error,
		pending,
		busy,
		start,
		action,
		read,
		dismissedProblem,
		setDismissedProblem,
		pollTick
	};
}
function AccountProvider(props) {
	return createComponent(AccountContext.Provider, {
		get value() {
			return createAccountActions();
		},
		get children() {
			return props.children;
		}
	});
}
function useAccount() {
	const account = useContext(AccountContext);
	if (account === void 0) throw new TypeError("AccountProvider is required for account controls");
	return account;
}
var AccountContext;
function init_account_context() {
	return (init_account_context = __esmMin((() => {
		init_web();
		init_solid();
		init_types();
		init_src();
		init_daemon();
		AccountContext = createContext();
	})))();
}
// src/chat-workspace-offer.css
function init_chat_workspace_offer() {
	return (init_chat_workspace_offer = __esmMin((() => {})))();
}
// src/account-view.ts
/** Retained registration profiles cannot name a different active account. */
function accountMenuView(state) {
	if (state === void 0) return void 0;
	if (state.account === null) return {
		label: "Account recovery",
		dropdownEmail: void 0
	};
	const contact = state.registration?.contact;
	const profile = contact?.current ? contact.profile : void 0;
	const initials = [profile?.first_name, profile?.last_name].map((name) => Array.from(name?.trim().normalize("NFC") ?? "")[0] ?? "").join("").toUpperCase();
	return {
		label: initials || state.account.email,
		dropdownEmail: initials ? state.account.email : void 0
	};
}
// src/account-picker.tsx
/** Installation account controls. No Team authority is inferred from account identity. */
function AccountPicker(props = {}) {
	const { state, error, pending, busy, start, action, dismissedProblem, setDismissedProblem } = useAccount();
	let menuElement;
	const closeMenu = (restoreFocus = false) => {
		if (menuElement === void 0) return;
		menuElement.open = false;
		if (restoreFocus) menuElement.querySelector("summary")?.focus();
	};
	onMount(() => {
		const outside = (event) => {
			if (event.target instanceof Node && !menuElement?.contains(event.target)) closeMenu();
		};
		const escape = (event) => {
			if (event.key === "Escape" && menuElement?.open) closeMenu(true);
		};
		document.addEventListener("pointerdown", outside);
		document.addEventListener("keydown", escape);
		onCleanup(() => {
			document.removeEventListener("pointerdown", outside);
			document.removeEventListener("keydown", escape);
		});
	});
	const menu = () => accountMenuView(state());
	const recoverable = () => state()?.status === "storage_unavailable";
	const problem = () => error() ?? state()?.message;
	const visibleProblem = () => problem() === dismissedProblem() ? void 0 : problem();
	const notice = createComponent(Show, {
		get when() {
			return visibleProblem();
		},
		children: (message) => createComponent(Alert, {
			dismissLabel: "Dismiss account connection error",
			onDismiss: () => setDismissedProblem(message()),
			get children() {
				return memo(() => !!(message() === "Connection expired. Start again." || message() === "Connection expired. Connect again."))() ? "Account connection expired, try again" : message();
			}
		})
	});
	onMount(() => props.onNotice?.(notice));
	onCleanup(() => props.onNotice?.(void 0));
	return [(() => {
		var _el$ = _tmpl$3$1();
		insert(_el$, createComponent(Show, {
			get when() {
				return state() !== void 0;
			},
			get children() {
				return createComponent(Show, {
					get when() {
						return pending();
					},
					get fallback() {
						return createComponent(Show, {
							get when() {
								return state()?.account != null || recoverable();
							},
							get fallback() {
								return [createComponent(Show, {
									get when() {
										return state()?.status === "configuration_unavailable";
									},
									get children() {
										return props.children;
									}
								}), createComponent(Show, {
									get when() {
										return state()?.status !== "configuration_unavailable";
									},
									get children() {
										var _el$1 = _tmpl$4$1();
										addEventListener(_el$1, "click", start, true);
										createRenderEffect(() => _el$1.disabled = busy());
										return _el$1;
									}
								})];
							},
							get children() {
								var _el$4 = _tmpl$5$1(), _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, _el$8 = _el$5.nextSibling, _el$0 = _el$8.firstChild;
								_el$4.addEventListener("toggle", (event) => {
									if (event.currentTarget.open) props.onMenuOpen?.();
								});
								var _ref$ = menuElement;
								typeof _ref$ === "function" ? use(_ref$, _el$4) : menuElement = _el$4;
								insert(_el$5, () => menu()?.label, _el$6);
								insert(_el$5, createComponent(Show, {
									get when() {
										return props.workspaceLabel;
									},
									children: (label) => (() => {
										var _el$10 = _tmpl$6$1();
										insert(_el$10, label);
										return _el$10;
									})()
								}), _el$6);
								insert(_el$7, createComponent(ChevronDownIcon, {}));
								_el$8.addEventListener("change", (event) => {
									if (event.target instanceof Element && event.target.matches("select")) closeMenu(true);
								});
								_el$8.$$click = (event) => {
									if (event.target instanceof Element && event.target.closest("button") !== null) closeMenu(true);
								};
								insert(_el$8, createComponent(Show, {
									get when() {
										return menu()?.dropdownEmail;
									},
									children: (email) => (() => {
										var _el$11 = _tmpl$7$1();
										insert(_el$11, email);
										return _el$11;
									})()
								}), _el$0);
								insert(_el$8, () => props.children, _el$0);
								insert(_el$8, createComponent(Show, {
									get when() {
										return state()?.status === "reauthentication_required";
									},
									get children() {
										var _el$9 = _tmpl$4$1();
										addEventListener(_el$9, "click", start, true);
										createRenderEffect(() => _el$9.disabled = busy());
										return _el$9;
									}
								}), _el$0);
								_el$0.$$click = () => {
									action("sign-out");
								};
								createRenderEffect(() => _el$0.disabled = busy());
								return _el$4;
							}
						});
					},
					get children() {
						return _tmpl$$1();
					}
				});
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return pending();
			},
			get children() {
				var _el$3 = _tmpl$2$1();
				insert(_el$3, createComponent(Progress, {
					busy: true,
					message: "Complete your login in the tab that opened. Keep Operator running."
				}), null);
				insert(_el$3, createComponent(Button, {
					type: "button",
					variant: "subtle",
					get disabled() {
						return busy();
					},
					onClick: () => {
						action("cancel");
					},
					children: "Cancel login"
				}), null);
				return _el$3;
			}
		}), null);
		return _el$;
	})(), createComponent(Show, {
		get when() {
			return props.onNotice === void 0;
		},
		children: notice
	})];
}
/** Contextual offers use the same login owner and its global progress popup. */
function LogInAction() {
	const account = useAccount();
	return createComponent(Button, {
		type: "button",
		get disabled() {
			return account.pending() || account.busy() || account.state()?.status === "configuration_unavailable" || account.state()?.status === "storage_unavailable";
		},
		get onClick() {
			return account.start;
		},
		children: "Log in"
	});
}
var _tmpl$$1, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7$1;
function init_account_picker$1() {
	return (init_account_picker$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_icons();
		init_account_context();
		_tmpl$$1 = /*#__PURE__*/ template(`<button type=button class="button button--subtle"disabled>Logging in…`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<div class=account-picker-progress role=region aria-label="Login in progress">`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<div class=account-picker aria-label="Account connection">`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<button class="button button--subtle">Log in`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<details class=account-picker-menu><summary class="button button--subtle"> <span class=account-picker-chevron></span></summary><div class=account-picker-dropdown><button class="button button--subtle">Sign out`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<span class=account-picker-workspace>`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<span class=account-picker-email>`);
		delegateEvents(["click"]);
	})))();
}
// src/cost-amount.ts
function decimalParts(value) {
	const match = DECIMAL_PATTERN.exec(value);
	if (match === null) throw new InvalidCostAmountError(`Invalid exact decimal amount: ${value}`);
	const [, sign, whole, fraction = "", exponentText = "0"] = match;
	if (whole === void 0) throw new InvalidCostAmountError(`Invalid exact decimal amount: ${value}`);
	const exponent = Number.parseInt(exponentText, 10);
	if (!Number.isSafeInteger(exponent)) throw new InvalidCostAmountError(`Exact decimal exponent is out of range: ${value}`);
	let digits = `${whole}${fraction}`.replace(/^0+(?=\d)/, "");
	let scale = fraction.length - exponent;
	if (scale < 0) {
		digits += "0".repeat(-scale);
		scale = 0;
	}
	return {
		negative: sign === "-",
		coefficient: BigInt(digits),
		scale
	};
}
function exactPlainDecimal(parts) {
	if (parts.coefficient === 0n) return "0";
	let digits = parts.coefficient.toString();
	if (parts.scale > 0) {
		digits = digits.padStart(parts.scale + 1, "0");
		const split = digits.length - parts.scale;
		digits = `${digits.slice(0, split)}.${digits.slice(split)}`.replace(/0+$/, "").replace(/\.$/, "");
	}
	return `${parts.negative ? "-" : ""}${digits}`;
}
/** Formats an exact decimal as money without converting it to a binary float. */
function formatCostAmount(value) {
	const parts = decimalParts(value);
	if (parts.coefficient === 0n) return "0.00";
	const divisor = parts.scale > 2 ? 10n ** BigInt(parts.scale - 2) : 1n;
	const cents = parts.scale > 2 ? (parts.coefficient + divisor / 2n) / divisor : parts.coefficient * 10n ** BigInt(2 - parts.scale);
	if (cents === 0n) return exactPlainDecimal(parts);
	const digits = cents.toString().padStart(3, "0");
	return `${parts.negative ? "-" : ""}${digits.slice(0, -2)}.${digits.slice(-2)}`;
}
/** Compares the source values exactly, before either is rounded for display. */
function costsWithinOneCent(left, right) {
	const first = decimalParts(left);
	const second = decimalParts(right);
	const scale = Math.max(2, first.scale, second.scale);
	const signed = (parts) => (parts.negative ? -1n : 1n) * parts.coefficient * 10n ** BigInt(scale - parts.scale);
	const difference = signed(first) - signed(second);
	return (difference < 0n ? -difference : difference) <= 10n ** BigInt(scale - 2);
}
function formatAttributedCostAmount(currency, billed, effective) {
	if (costsWithinOneCent(billed, effective)) return `${currency}: ${formatCostAmount(billed)}`;
	return `${currency}: billed ${formatCostAmount(billed)}, effective ${formatCostAmount(effective)}`;
}
var DECIMAL_PATTERN, InvalidCostAmountError;
function init_cost_amount() {
	return (init_cost_amount = __esmMin((() => {
		DECIMAL_PATTERN = /^([+-]?)(\d+)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/;
		InvalidCostAmountError = class extends Error {
			name = "InvalidCostAmountError";
		};
	})))();
}
// src/cost-page-state.ts
/** Creation remains available only when this unfinished source's export is not listed yet. */
function unfinishedAzureExportMissing(source, exports) {
	return source?.cloud === "azure" && source.stage === "configuring" && source.stack?.name === azureCostStackName(source.setupAccount) && !exports.some((item) => item.name === source.export.name);
}
/** A listed supported export is selected, including for an unfinished source. Creation is the choice when no supported export is listed, or this source's export does not exist yet. */
function azureOffersNewExport(source, exports) {
	return exports.length === 0 || unfinishedAzureExportMissing(source, exports);
}
function azureExportChoiceAfterDiscovery(input) {
	if (input.exports.length === 0 || unfinishedAzureExportMissing(input.repairing, input.exports)) return AZURE_NEW_EXPORT;
	if (input.repairing === void 0) return input.exports[0]?.name ?? "azure-new-export";
	return input.exports.find((item) => item.name === input.repairing?.export.name)?.name ?? "";
}
function azureCostReviewLines(input) {
	const creating = input.createExport && !input.repairing;
	return [
		`Use subscription ${input.subscriptionId} with your signed-in Azure identity.`,
		`${creating ? "Create" : "Use existing"} FOCUS export ${input.exportName}, delivering files to container ${input.container} in storage account ${input.storageAccount}.`,
		input.repairing ? "Reuse the existing OpsCanvas application and service principal in this subscription's Entra tenant." : "Create a dedicated OpsCanvas application and service principal in this subscription's Entra tenant.",
		input.repairing ? "Register and verify a replacement certificate before retiring the previous credentials." : "Register a certificate credential so OpsCanvas can authenticate automatically.",
		`Grant the service principal Storage Blob Data Reader access to the ${input.container} container only.`,
		`Setup requires your signed-in identity to have permission to manage the Entra application${creating ? ", create the export resources, and" : " and"} assign the container role. If access is denied, ask an administrator or use an authorized sign-in.`
	];
}
/** Actions from discovery that block the export choice currently on Review. */
function azureBlockedSetupActions(missing, createExport) {
	const required = new Set(azureSetupActions(createExport));
	return missing.filter((action) => required.has(action));
}
function azureMissingPermissionMessage(missing) {
	return `This sign-in cannot ${missing.map((action) => `${azureSetupActionText[action]} (${action})`).join("; ")}. Ask a subscription Owner or User Access Administrator to grant ${missing.length === 1 ? "that permission" : "those permissions"}, or sign in as an identity that can. Nothing has been created.`;
}
/** What Review says after the subscription permission check has passed. Entra application rights are not part of that check. */
function azureConfirmedSetupMessage(createExport) {
	return createExport ? "Confirmed. This sign-in can create the resource group, storage account, deployment stack, and FOCUS export, and assign Storage Blob Data Reader on the export container." : "Confirmed. This sign-in can assign Storage Blob Data Reader on the export container.";
}
/** The error-bar message shown on Review for this export choice, or null when Confirm can proceed. Repair continues so an interrupted setup can be cleaned up. */
function azureReviewPermissionProblem(missing, createExport, repairing) {
	if (repairing) return null;
	const blocked = azureBlockedSetupActions(missing, createExport);
	return blocked.length === 0 ? null : azureMissingPermissionMessage(blocked);
}
function costSourcesRequest(signal) {
	return {
		method: "GET",
		path: COST_SOURCES_PATH,
		schema: costSourcesResponseSchema,
		attempted: "read configured cost schedules",
		...signal === void 0 ? {} : { signal },
		timeoutMs: COST_SOURCES_REQUEST_TIMEOUT_MS
	};
}
function operationRestartGuidance(operation, restartCommand, now = Date.now()) {
	const required = operationRestartRequired(operation, now);
	return {
		required,
		command: required ? restartCommand ?? null : null
	};
}
/** Starts creation with product defaults and no repair-only source context. */
function freshCostSetupDraft() {
	return {
		sourceId: void 0,
		region: "us-east-1",
		exportName: "opscanvas-focus",
		dailyTime: "09:09",
		replaceCredentials: false,
		discoveredExports: [],
		exportChoice: "",
		verifiedAccount: "",
		bucketOwnerAccount: "",
		encryptionChoice: "",
		kmsKeyArn: "",
		encryptionDeclarationReason: null,
		preview: null,
		token: null,
		loginRecoveryAvailable: false,
		step: "account"
	};
}
/** Preserves an owning operation problem and appends independent refresh failures. */
function costLoadProblem(sourceFailure, identityFailure, preservedProblem) {
	const failures = [
		preservedProblem ?? void 0,
		sourceFailure,
		identityFailure
	].filter((failure) => failure !== void 0);
	return failures.length === 0 ? null : [...new Set(failures)].join(" ");
}
/** Keeps a row-aligned schedule editor inside the visible viewport. */
function scheduleModalPlacement(row, viewport, estimatedHeight = 430) {
	const gutter = 16;
	const width = Math.max(0, Math.min(row.width, viewport.width - 32));
	return {
		left: Math.min(Math.max(gutter, row.left), Math.max(gutter, viewport.width - gutter - width)),
		top: Math.min(Math.max(gutter, row.top), Math.max(gutter, viewport.height - gutter - estimatedHeight)),
		width
	};
}
function costDailyTimeValue(source) {
	if (source.dailyTime === void 0) return null;
	return `${String(source.dailyTime.hour).padStart(2, "0")}:${String(source.dailyTime.minute).padStart(2, "0")}`;
}
/** Restores the persisted time only when a discovered export identifies an existing source. */
function savedDailyTimeForExport(sources, exportArn) {
	const source = sources.find((candidate) => candidate.export.arn === exportArn);
	return source === void 0 ? null : costDailyTimeValue(source);
}
function scheduleEditRequest(sourceId, value) {
	const [hour, minute] = value.split(":").map(Number);
	const body = costScheduleEditRequestSchema.safeParse({ dailyTime: {
		hour,
		minute
	} });
	return body.success ? {
		path: costSourceSchedulePath(sourceId),
		body: body.data
	} : null;
}
function scheduleEditSucceeded(operation) {
	return operation?.kind === "schedule" && operation.state === "succeeded";
}
/** An unfinished AWS export has been saved and has no ARN yet. */
function awsResumesNewExport(source) {
	return source !== void 0 && source.cloud !== "azure" && source.stage === "configuring" && source.export.arn === null;
}
/** A fresh setup hides creation once an export is listed. An unfinished new export stays selected. */
function awsExportChoiceAfterDiscovery(input) {
	if (awsResumesNewExport(input.repairing) || input.exports.length === 0) return "new";
	return "";
}
function isCostDestinationAccount(value) {
	return AWS_ACCOUNT_ID.test(value.trim());
}
/** Candidate bucket owners with their evidence kept visible to the practitioner. */
function costDestinationAccountSuggestions(verifiedAccount, identities) {
	const suggestions = [];
	const seen = /* @__PURE__ */ new Set();
	const add = (accountId, description) => {
		const normalized = accountId.trim();
		if (!isCostDestinationAccount(normalized) || seen.has(normalized)) return;
		seen.add(normalized);
		suggestions.push({
			accountId: normalized,
			description
		});
	};
	add(verifiedAccount, "Selected profile, verified now");
	for (const identity of identities) {
		if (identity.provider !== "aws" || identity.accountId === null || identity.accountProvenance === null) continue;
		const name = identity.alias ?? identity.selector;
		const evidence = identity.accountProvenance === "verified" ? "previously verified" : "declared by profile";
		add(identity.accountId, `${name}, ${evidence}`);
	}
	return suggestions;
}
function operationRestartRequired(operation, now = Date.now()) {
	if (operation?.state !== "running" || operation.deadlineAt === void 0) return false;
	const deadline = Date.parse(operation.deadlineAt);
	return Number.isFinite(deadline) && now >= deadline;
}
function selectedCostExport(exports, choice, name, destinationAccount = "", encryptionChoice = "", kmsKeyArn = "", requireEncryptionDeclaration = false) {
	if (choice === "new") return {
		kind: "new",
		name,
		timeGranularity: "DAILY"
	};
	const selected = exports.find((item) => item.arn === choice);
	if (selected === void 0) return null;
	const owner = (selected.destinationAccount ?? destinationAccount).trim();
	if (!isCostDestinationAccount(owner)) return null;
	let declaration = {};
	if (requireEncryptionDeclaration) {
		if (encryptionChoice === "no-kms") declaration = { kmsKeyArn: null };
		else if (encryptionChoice === "kms" && isCostKmsKeyArn(kmsKeyArn.trim(), selected.region, `arn:${selected.arn.split(":")[1] ?? ""}`)) declaration = { kmsKeyArn: kmsKeyArn.trim() };
		else return null;
	}
	return {
		kind: "existing",
		exportArn: selected.arn,
		destinationAccount: owner,
		...declaration
	};
}
function costSourceStateLabel(source) {
	if (source.stage === "configuring") return "Configuring";
	if (source.stage === "disabled") return "Disabled";
	if (source.readiness.state === "armed") return "Armed";
	if (source.latestOutcome?.outcome === "waiting_for_delivery") return "Waiting for first delivery";
	return "Needs attention";
}
function costScheduleRowAction(source) {
	return source.stage === "disabled" ? "enable" : "edit";
}
function reviewActionLabel(_mode) {
	return "Run";
}
function costReviewSummary(mode) {
	return mode === "reuse-export" ? "The CloudFormation stack will configure your machine to download CUR data exports." : "The CloudFormation stack will create a new CUR data export and configure your machine to download them.";
}
function scheduledSources(sources) {
	return sources.filter((source) => source.schedule !== null || source.stage === "disabled");
}
function recoverySources(sources) {
	return sources.filter((source) => source.schedule === null && source.stage !== "disabled");
}
function encryptionInspectionReason(reason) {
	switch (reason) {
		case "empty": return "No nonempty export object is available yet.";
		case "bounded": return "No nonempty object was found in the first 100 export objects.";
		case "denied": return "The selected AWS identity could not list the export objects or read their headers.";
	}
}
/** Structured diagnostics are shown only for the operation that owns the visible error. */
function azureSetupProblem(operation, message) {
	if (operation?.kind !== "confirm" || !("failure" in operation) || operation.failure.message !== message) return null;
	const detail = operation.failure.azureSetup;
	if (detail === void 0) return null;
	const cleanup = [];
	const exportSettled = detail.cleanup?.export === void 0 || detail.cleanup.export === "removed" || detail.cleanup.export === "not_created";
	const cleanupComplete = detail.cleanup?.application === "removed" && detail.cleanup.roleAssignment !== "unknown" && detail.cleanup.stack !== "unknown" && detail.cleanup.localCertificates !== "unknown" && exportSettled;
	if (cleanupComplete) cleanup.push(detail.cleanup?.stack === void 0 ? "Temporary application removed. No manual cleanup needed." : "New setup resources and staged certificate removed. No manual cleanup needed.");
	else if (detail.cleanup !== void 0) {
		cleanup.push(detail.cleanup.application === "removed" ? "The temporary application was removed." : "The temporary application could not be removed. Ask an administrator to remove the application listed in Technical details.");
		cleanup.push(detail.cleanup.roleAssignment === "not_created" ? "No container role assignment was created." : detail.cleanup.roleAssignment === "removed" ? "The container role assignment was removed." : "Role-assignment cleanup could not be confirmed. Ask an administrator to check the listed principal and scope for remaining access.");
		if (detail.cleanup.stack !== void 0) cleanup.push(detail.cleanup.stack === "not_created" ? "No export stack was created." : detail.cleanup.stack === "removed" ? "The new export stack was removed." : "Stack cleanup could not be confirmed. Retry cleanup or ask an administrator to review the listed stack.");
		if (detail.cleanup.export === "not_created") cleanup.push("No new FOCUS export was created.");
		else if (detail.cleanup.export === "removed") cleanup.push("The new FOCUS export was removed.");
		else if (detail.cleanup.export === "left") cleanup.push("The named export does not deliver to this setup's container, so it was left in place. No other export was changed.");
		else if (detail.cleanup.export === "unknown") cleanup.push("The new FOCUS export could not be removed. Retry cleanup. No other export was changed.");
		if (detail.cleanup.localCertificates !== void 0) cleanup.push(detail.cleanup.localCertificates === "removed" ? "The staged local certificate was removed." : "The staged local certificate could not be removed. Retry cleanup.");
	}
	const technical = [
		...detail.step === void 0 ? [] : [{
			label: "Step",
			value: detail.step
		}],
		...detail.httpStatus === void 0 ? [] : [{
			label: "HTTP status",
			value: String(detail.httpStatus)
		}],
		...detail.azureCode === void 0 ? [] : [{
			label: "Azure error code",
			value: detail.azureCode
		}],
		...detail.azureMessage === void 0 ? [] : [{
			label: "Azure message",
			value: detail.azureMessage
		}],
		{
			label: "Subscription ID",
			value: detail.subscriptionId
		},
		...detail.permission === void 0 ? [] : [{
			label: "Required permission",
			value: detail.permission
		}],
		{
			label: detail.scope.includes("/blobServices/") ? "Container scope" : "Scope",
			value: detail.scope
		},
		...detail.stackName === void 0 ? [] : [{
			label: "Stack name",
			value: detail.stackName
		}],
		...detail.stackId === void 0 ? [] : [{
			label: "Stack ID",
			value: detail.stackId
		}],
		...detail.cleanup?.roleAssignment === "unknown" ? [{
			label: "Role cleanup action",
			value: "Microsoft.Authorization/roleAssignments/delete"
		}] : [],
		...cleanupComplete || detail.applicationId === void 0 ? [] : [{
			label: "Application ID",
			value: detail.applicationId
		}],
		...cleanupComplete || detail.servicePrincipalId === void 0 ? [] : [{
			label: "Principal ID",
			value: detail.servicePrincipalId
		}]
	];
	const permission = detail.permission ?? "";
	return {
		title: permission.includes("Microsoft.Authorization/roleAssignments/write") ? "Azure setup cannot assign the container role" : permission.length > 0 ? "Azure setup is missing a required permission" : "Azure setup needs attention",
		cleanup,
		technical
	};
}
var azureSetupActionText, AWS_ACCOUNT_ID;
function init_cost_page_state() {
	return (init_cost_page_state = __esmMin((() => {
		init_src();
		azureSetupActionText = {
			"Microsoft.Authorization/roleAssignments/write": "assign Storage Blob Data Reader on the export container",
			"Microsoft.Resources/deploymentStacks/write": "create the deployment stack",
			"Microsoft.Resources/subscriptions/resourceGroups/write": "create the resource group",
			"Microsoft.Storage/storageAccounts/write": "create the storage account",
			"Microsoft.CostManagement/exports/write": "create the FOCUS export"
		};
		AWS_ACCOUNT_ID = /^\d{12}$/u;
	})))();
}
// src/cost-operation-poll.ts
/** Polls while its owning browser component remains alive. */
async function pollCostOperation(id, options) {
	while (!options.signal.aborted) {
		const answer = await options.send({
			method: "GET",
			path: costOperationPath(id),
			schema: costOperationResponseSchema,
			attempted: "follow cost setup progress",
			signal: options.signal
		});
		if (isAborted(options.signal)) return null;
		if (!answer.ok) {
			options.onProblem(answer.error.message);
			return null;
		}
		const operation = answer.value.value;
		options.onOperation(operation);
		if (operation.state !== "running") {
			if (operation.state !== "succeeded" && operation.state !== "waiting_for_delivery") options.onProblem(operationFailure(operation));
			return operation;
		}
		if (!await waitForNextPoll(options.signal, options.intervalMs ?? 250)) return null;
	}
	return null;
}
function waitForNextPoll(signal, intervalMs) {
	if (signal.aborted) return Promise.resolve(false);
	return new Promise((resolve) => {
		const finish = (continued) => {
			clearTimeout(timer);
			signal.removeEventListener("abort", aborted);
			resolve(continued);
		};
		const aborted = () => {
			finish(false);
		};
		const timer = setTimeout(() => {
			finish(true);
		}, intervalMs);
		signal.addEventListener("abort", aborted, { once: true });
	});
}
function isAborted(signal) {
	return signal.aborted;
}
function operationFailure(operation) {
	if (operation.state === "running" || operation.state === "succeeded" || operation.state === "waiting_for_delivery") return "The operation needs attention.";
	return operation.kind === "check" ? operation.result.failure.message : operation.failure.message;
}
function init_cost_operation_poll() {
	return (init_cost_operation_poll = __esmMin((() => {
		init_src();
	})))();
}
// src/cost-page.tsx
function CostPage() {
	const sendRequest = useWorkspace().send;
	let page;
	const initialSetupDraft = freshCostSetupDraft();
	const [sources, setSources] = createSignal([]);
	const [restartCommand, setRestartCommand] = createSignal();
	const [identities, setIdentities] = createSignal([]);
	const [problem, setProblem] = createSignal(null);
	const [setup, setSetup] = createSignal(false);
	const [provider, setProvider] = createSignal("aws");
	const [azureExports, setAzureExports] = createSignal([]);
	const [azureMissingActions, setAzureMissingActions] = createSignal([]);
	const [azureUnsupported, setAzureUnsupported] = createSignal([]);
	const [step, setStep] = createSignal(initialSetupDraft.step);
	const [identity, setIdentity] = createSignal("");
	const [sourceId, setSourceId] = createSignal(initialSetupDraft.sourceId);
	const [region, setRegion] = createSignal(initialSetupDraft.region);
	const [exportName, setExportName] = createSignal(initialSetupDraft.exportName);
	const [discoveredExports, setDiscoveredExports] = createSignal(initialSetupDraft.discoveredExports);
	const [unsupportedExports, setUnsupportedExports] = createSignal([]);
	const [exportChoice, setExportChoice] = createSignal(initialSetupDraft.exportChoice);
	const [verifiedAccount, setVerifiedAccount] = createSignal(initialSetupDraft.verifiedAccount);
	const [bucketOwnerAccount, setBucketOwnerAccount] = createSignal(initialSetupDraft.bucketOwnerAccount);
	const [encryptionChoice, setEncryptionChoice] = createSignal(initialSetupDraft.encryptionChoice);
	const [kmsKeyArn, setKmsKeyArn] = createSignal(initialSetupDraft.kmsKeyArn);
	const [encryptionDeclarationReason, setEncryptionDeclarationReason] = createSignal(initialSetupDraft.encryptionDeclarationReason);
	function resetEncryption() {
		setEncryptionChoice("");
		setKmsKeyArn("");
		setEncryptionDeclarationReason(null);
	}
	function resetDestinationOwner() {
		setBucketOwnerAccount("");
	}
	const [dailyTime, setDailyTime] = createSignal(initialSetupDraft.dailyTime);
	const [dailyTimeEdited, setDailyTimeEdited] = createSignal(false);
	const [loginRecoveryAvailable, setLoginRecoveryAvailable] = createSignal(initialSetupDraft.loginRecoveryAvailable);
	const [preview, setPreview] = createSignal(initialSetupDraft.preview);
	const [token, setToken] = createSignal(initialSetupDraft.token);
	const [operation, setOperation] = createSignal(null);
	const azureProblem = createMemo(() => setup() && provider() === "azure" ? azureSetupProblem(operation(), problem()) : null);
	const [scheduleEditor, setScheduleEditor] = createSignal(null);
	const [scheduleTime, setScheduleTime] = createSignal("");
	const [busy, setBusy] = createSignal(false);
	const [activity, setActivity] = createSignal("");
	const [expandedSources, setExpandedSources] = createSignal(/* @__PURE__ */ new Set());
	function toggleHistory(sourceId) {
		setExpandedSources((current) => {
			const next = new Set(current);
			if (next.has(sourceId)) next.delete(sourceId);
			else next.add(sourceId);
			return next;
		});
	}
	async function runSetup(action, message) {
		if (busy()) return;
		setBusy(true);
		setOperation(null);
		setActivity(message);
		page?.scrollIntoView({
			block: "start",
			behavior: "instant"
		});
		try {
			await action();
		} finally {
			if (!disposed) setBusy(false);
		}
	}
	let disposed = false;
	const lifetime = new AbortController();
	const pageDisposed = () => lifetime.signal.aborted;
	let refreshTimer;
	async function refresh() {
		if (!setup() && !busy() && document.visibilityState === "visible") await load();
		if (!disposed) refreshTimer = setTimeout(() => void refresh(), 15e3);
	}
	onMount(() => void refresh());
	onCleanup(() => {
		disposed = true;
		lifetime.abort();
		clearTimeout(refreshTimer);
	});
	async function load(preservedProblem) {
		const [sourceResult, identityResult] = await Promise.all([sendRequest(costSourcesRequest(lifetime.signal)), sendRequest({
			method: "GET",
			path: IDENTITY_APPROVE_PATH,
			schema: identityListSchema,
			attempted: "read approved AWS identities",
			signal: lifetime.signal
		})]);
		if (pageDisposed()) return;
		if (sourceResult.ok) {
			setSources(sourceResult.value.value.sources);
			setRestartCommand(sourceResult.value.value.restartCommand);
		}
		if (identityResult.ok) {
			const approved = identityResult.value.value.identities.filter((candidate) => candidate.provider === "aws" || candidate.provider === "azure");
			setIdentities(approved);
			const current = approved.filter((candidate) => candidate.provider === provider());
			if ((identity() === "" || !current.some((candidate) => candidate.selector === identity())) && current[0] !== void 0) setIdentity(current[0].selector);
		}
		setProblem(costLoadProblem(sourceResult.ok ? void 0 : sourceResult.error.message, identityResult.ok ? void 0 : identityResult.error.message, preservedProblem));
	}
	function beginFreshSetup() {
		const draft = freshCostSetupDraft();
		setSourceId(draft.sourceId);
		setRegion(draft.region);
		setExportName(draft.exportName);
		setDailyTime(draft.dailyTime);
		setDailyTimeEdited(false);
		setDiscoveredExports(draft.discoveredExports);
		setUnsupportedExports([]);
		setExportChoice(draft.exportChoice);
		setVerifiedAccount(draft.verifiedAccount);
		setBucketOwnerAccount(draft.bucketOwnerAccount);
		setEncryptionChoice(draft.encryptionChoice);
		setKmsKeyArn(draft.kmsKeyArn);
		setEncryptionDeclarationReason(draft.encryptionDeclarationReason);
		setPreview(draft.preview);
		setToken(draft.token);
		setLoginRecoveryAvailable(draft.loginRecoveryAvailable);
		setStep(draft.step);
		setProblem(null);
		setSetup(true);
	}
	function chooseProvider(next) {
		if (next === provider()) return;
		setSourceId(void 0);
		setProvider(next);
		const match = identities().find((candidate) => candidate.provider === next);
		setIdentity(match?.selector ?? "");
		setDiscoveredExports([]);
		setAzureExports([]);
		setAzureUnsupported([]);
		setAzureMissingActions([]);
		setUnsupportedExports([]);
		setExportChoice("");
		setVerifiedAccount("");
		setPreview(null);
		setToken(null);
		setProblem(null);
		setStep("account");
	}
	async function discover() {
		if (provider() === "azure") {
			await discoverAzure();
			return;
		}
		setProblem(null);
		setLoginRecoveryAvailable(false);
		setExportChoice("");
		setUnsupportedExports([]);
		setVerifiedAccount("");
		resetDestinationOwner();
		resetEncryption();
		const accepted = await sendRequest({
			method: "POST",
			path: COST_SETUP_DISCOVER_PATH,
			schema: costOperationAcceptedSchema,
			attempted: "discover AWS FOCUS exports",
			body: {
				identity: {
					provider: "aws",
					selector: identity()
				},
				region: region(),
				sourceId: sourceId()
			},
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind === "discover" && terminal.state === "succeeded") {
			setVerifiedAccount(terminal.result.account);
			setDiscoveredExports(terminal.result.exports);
			setUnsupportedExports(terminal.result.unsupportedExports);
			const repairing = sources().find((source) => source.id === sourceId());
			setExportChoice(awsExportChoiceAfterDiscovery({
				repairing,
				exports: terminal.result.exports
			}));
			if (repairing !== void 0 && awsResumesNewExport(repairing)) {
				setExportName(repairing.export.name);
				if (repairing.export.region !== null) setRegion(repairing.export.region);
			}
			setActivity("");
			setStep("export");
		} else if (terminal.kind === "discover" && terminal.state === "action_required" && terminal.failure.recovery === "aws-sso-device-code") setLoginRecoveryAvailable(true);
	}
	async function discoverAzure() {
		setProblem(null);
		setLoginRecoveryAvailable(false);
		setAzureExports([]);
		setAzureUnsupported([]);
		setAzureMissingActions([]);
		setExportChoice("");
		const accepted = await sendRequest({
			method: "POST",
			path: COST_SETUP_AZURE_DISCOVER_PATH,
			schema: costOperationAcceptedSchema,
			attempted: "discover Azure FOCUS exports",
			body: { identity: {
				provider: "azure",
				selector: identity()
			} },
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind === "azure-discover" && terminal.state === "succeeded") {
			setVerifiedAccount(terminal.result.subscriptionId);
			setAzureExports(terminal.result.exports);
			setAzureUnsupported(terminal.result.unsupportedExports);
			setAzureMissingActions(terminal.result.missingActions);
			const repairing = sources().find((source) => source.id === sourceId());
			setExportChoice(azureExportChoiceAfterDiscovery({
				repairing,
				exports: terminal.result.exports
			}));
			setActivity("");
			setStep("export");
			return;
		}
		if ("failure" in terminal) setProblem(terminal.failure.message);
	}
	async function checkAzurePermissions() {
		setProblem(null);
		const accepted = await sendRequest({
			method: "POST",
			path: COST_SETUP_AZURE_DISCOVER_PATH,
			schema: costOperationAcceptedSchema,
			attempted: "check Azure setup permissions",
			body: { identity: {
				provider: "azure",
				selector: identity()
			} },
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind !== "azure-discover" || terminal.state !== "succeeded") {
			if ("failure" in terminal) setProblem(terminal.failure.message);
			return;
		}
		setVerifiedAccount(terminal.result.subscriptionId);
		setAzureExports(terminal.result.exports);
		setAzureUnsupported(terminal.result.unsupportedExports);
		setAzureMissingActions(terminal.result.missingActions);
		const choice = exportChoice();
		if (choice !== "azure-new-export" && !terminal.result.exports.some((item) => item.name === choice)) {
			setExportChoice("");
			setProblem("That export is no longer available. Choose an export and continue.");
			setActivity("");
			return;
		}
		const repairing = sourceId() !== void 0 && sources().find((source) => source.id === sourceId())?.stage !== "configuring";
		const permissionProblem = azureReviewPermissionProblem(terminal.result.missingActions, choice === AZURE_NEW_EXPORT, repairing);
		setActivity("");
		if (permissionProblem !== null) setProblem(permissionProblem);
		setStep("review");
	}
	function changeIdentity(next) {
		if (next === identity()) return;
		setIdentity(next);
		setSourceId(void 0);
		setDiscoveredExports([]);
		setUnsupportedExports([]);
		setAzureMissingActions([]);
		setExportChoice("");
		setVerifiedAccount("");
		resetDestinationOwner();
		resetEncryption();
		setPreview(null);
		setToken(null);
		setLoginRecoveryAvailable(false);
		setStep("account");
	}
	async function login() {
		setProblem(null);
		const accepted = await sendRequest({
			method: "POST",
			path: COST_SETUP_LOGIN_PATH,
			schema: costOperationAcceptedSchema,
			attempted: "sign in to AWS",
			body: { identity: {
				provider: "aws",
				selector: identity()
			} },
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind === "login" && terminal.state === "succeeded") {
			setLoginRecoveryAvailable(false);
			await discover();
		}
	}
	async function cancelLogin() {
		const current = operation();
		if (current?.kind !== "login" || current.state !== "running") return;
		const accepted = await sendRequest({
			method: "POST",
			path: costOperationCancelPath(current.id),
			schema: costOperationAcceptedSchema,
			attempted: "cancel AWS sign-in",
			body: {},
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind === "login" && terminal.state === "canceled") {
			setProblem(null);
			setLoginRecoveryAvailable(true);
		}
	}
	async function prepare() {
		setProblem(null);
		const [hour, minute] = dailyTime().split(":").map(Number);
		const exportSelection = selectedCostExport(discoveredExports(), exportChoice(), exportName(), bucketOwnerAccount(), encryptionChoice(), kmsKeyArn(), encryptionDeclarationReason() !== null);
		if (exportSelection === null) {
			setProblem("Choose an export, enter its exact bucket owner when required, and provide a valid encryption declaration if requested.");
			return;
		}
		const request = {
			identity: {
				provider: "aws",
				selector: identity()
			},
			region: region(),
			sourceId: sourceId(),
			export: exportSelection,
			dailyTime: {
				hour,
				minute
			},
			replaceCredentials: false
		};
		const valid = costSetupSelectionSchema.safeParse(request);
		if (!valid.success) {
			setProblem("Enter a valid daily time and export selection before reviewing.");
			return;
		}
		const accepted = await sendRequest({
			method: "POST",
			path: COST_SETUP_PREPARE_PATH,
			schema: costOperationAcceptedSchema,
			attempted: "prepare AWS cost setup",
			body: valid.data,
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind === "prepare" && terminal.state === "succeeded") {
			setPreview(terminal.result.preview);
			setToken(terminal.result.preparationToken);
			setActivity("");
			setStep("review");
		} else if (terminal.kind === "prepare" && terminal.state === "action_required" && terminal.failure.recovery === "aws-sso-device-code") {
			setLoginRecoveryAvailable(true);
			setStep("account");
		} else if (terminal.kind === "prepare" && terminal.state === "action_required" && terminal.failure.recovery === "declare-export-encryption") {
			setEncryptionDeclarationReason(terminal.failure.encryptionInspectionReason ?? null);
			setStep("export");
		}
	}
	async function confirmAzure() {
		const [hour, minute] = dailyTime().split(":").map(Number);
		if (hour === void 0 || minute === void 0 || Number.isNaN(hour) || Number.isNaN(minute)) return;
		const creating = exportChoice() === AZURE_NEW_EXPORT;
		const selected = azureExports().find((item) => item.name === exportChoice());
		if (!creating && selected === void 0) return;
		const accepted = await sendRequest({
			method: "POST",
			path: COST_SETUP_AZURE_CONFIRM_PATH,
			schema: costOperationAcceptedSchema,
			attempted: "confirm Azure cost setup",
			body: creating ? {
				sourceId: sourceId(),
				identity: {
					provider: "azure",
					selector: identity()
				},
				createExport: true,
				dailyTime: {
					hour,
					minute
				},
				region: "eastus"
			} : {
				sourceId: sourceId(),
				identity: {
					provider: "azure",
					selector: identity()
				},
				createExport: false,
				exportName: selected?.name,
				storageAccount: selected?.storageAccount,
				storageAccountId: selected?.storageAccountId,
				container: selected?.container,
				directory: selected?.directory ?? null,
				datasetVersion: selected?.datasetVersion ?? null,
				dailyTime: {
					hour,
					minute
				}
			},
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind === "confirm" && terminal.state === "succeeded") {
			setSetup(false);
			setStep("account");
			await load();
		}
	}
	async function confirm() {
		const preparationToken = token();
		if (preparationToken === null) return;
		const accepted = await sendRequest({
			method: "POST",
			path: COST_SETUP_CONFIRM_PATH,
			schema: costOperationAcceptedSchema,
			attempted: "confirm AWS cost setup",
			body: { preparationToken },
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (terminal.kind === "confirm" && terminal.state === "succeeded") {
			setSetup(false);
			setStep("account");
			setPreview(null);
			setToken(null);
			await load();
			if (pageDisposed()) return;
			await startSourceOperation(costSourceCheckPath(terminal.result.sourceId), "run the first unattended cost download");
		}
	}
	async function startSourceOperation(path, attempted, body = {}) {
		setProblem(null);
		const accepted = await sendRequest({
			method: "POST",
			path,
			schema: costOperationAcceptedSchema,
			attempted,
			body,
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		if (await poll(accepted.value.value.operationId) === null || pageDisposed()) return;
		await load(problem());
	}
	async function enableSchedule(source) {
		const savedTime = costDailyTimeValue(source);
		if (savedTime === null) {
			setProblem("The saved schedule time is unavailable. Restart OpsCanvas and try again.");
			return;
		}
		const request = scheduleEditRequest(source.id, savedTime);
		if (request === null) {
			setProblem("The saved schedule time is invalid. Edit the source setup to repair it.");
			return;
		}
		await startSourceOperation(request.path, "enable the local cost schedule", request.body);
	}
	function openScheduleEditor(source, trigger) {
		const value = costDailyTimeValue(source);
		const row = trigger.closest(".cost-row");
		if (value === null || row === null) {
			setProblem("The saved schedule time is unavailable. Restart OpsCanvas and try again.");
			return;
		}
		setProblem(null);
		setScheduleTime(value);
		setScheduleEditor({
			source,
			trigger,
			placement: scheduleModalPlacement(row.getBoundingClientRect(), {
				width: window.innerWidth,
				height: window.innerHeight
			})
		});
	}
	function closeScheduleEditor() {
		const trigger = scheduleEditor()?.trigger;
		setScheduleEditor(null);
		queueMicrotask(() => trigger?.focus());
	}
	async function saveSchedule() {
		const editor = scheduleEditor();
		if (editor === null) return;
		const request = scheduleEditRequest(editor.source.id, scheduleTime());
		if (request === null) {
			setProblem("Choose a valid daily local time before saving.");
			return;
		}
		const accepted = await sendRequest({
			method: "POST",
			path: request.path,
			schema: costOperationAcceptedSchema,
			attempted: "save the local cost schedule",
			body: request.body,
			signal: lifetime.signal
		});
		if (pageDisposed()) return;
		if (!accepted.ok) {
			setProblem(accepted.error.message);
			return;
		}
		const terminal = await poll(accepted.value.value.operationId);
		if (terminal === null || pageDisposed()) return;
		if (!scheduleEditSucceeded(terminal)) return;
		await load();
		if (pageDisposed()) return;
		closeScheduleEditor();
	}
	async function poll(id) {
		return pollCostOperation(id, {
			send: sendRequest,
			signal: lifetime.signal,
			onOperation: setOperation,
			onProblem: setProblem
		});
	}
	function repair(source) {
		if (source.dailyTime === void 0) {
			setProblem("This partial setup was written by an older daemon. Restart OpsCanvas before repairing it.");
			return;
		}
		setProvider(source.cloud === "azure" ? "azure" : "aws");
		setSourceId(source.id);
		setIdentity(source.identity.selector);
		setRegion(source.export.region ?? "us-east-1");
		setDailyTime(`${String(source.dailyTime.hour).padStart(2, "0")}:${String(source.dailyTime.minute).padStart(2, "0")}`);
		setDailyTimeEdited(false);
		setDiscoveredExports([]);
		setUnsupportedExports([]);
		setExportChoice("");
		setVerifiedAccount("");
		resetDestinationOwner();
		resetEncryption();
		setPreview(null);
		setToken(null);
		setStep("account");
		setSetup(true);
	}
	return (() => {
		var _el$ = _tmpl$6(), _el$3 = _el$.firstChild.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$3.nextSibling, _el$6 = _el$5.firstChild;
		var _ref$ = page;
		typeof _ref$ === "function" ? use(_ref$, _el$) : page = _el$;
		insert(_el$4, (() => {
			var _c$ = memo(() => !!setup());
			return () => _c$() ? provider() === "azure" ? "Azure setup" : "AWS setup" : "Schedules";
		})());
		insert(_el$5, () => scheduledSources(sources()).length, _el$6);
		insert(_el$5, () => scheduledSources(sources()).length === 1 ? "schedule" : "schedules", null);
		insert(_el$, createComponent(Show, {
			get when() {
				return !setup();
			},
			get children() {
				return [_tmpl$(), (() => {
					var _el$8 = _tmpl$2(), _el$9 = _el$8.firstChild;
					_el$9.$$click = beginFreshSetup;
					createRenderEffect(() => _el$9.disabled = busy() || setup());
					return _el$8;
				})()];
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return memo(() => !!busy())() && !setup();
			},
			get children() {
				return createComponent(Progress, {
					get busy() {
						return busy();
					},
					get message() {
						return activity();
					}
				});
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return problem();
			},
			children: (message) => (() => {
				var _el$19 = _tmpl$8(), _el$20 = _el$19.firstChild;
				insert(_el$19, createComponent(Show, {
					get when() {
						return azureProblem();
					},
					children: (detail) => (() => {
						var _el$22 = _tmpl$9();
						insert(_el$22, () => detail().title);
						return _el$22;
					})()
				}), _el$20);
				insert(_el$20, message);
				insert(_el$19, createComponent(Show, {
					get when() {
						return azureProblem();
					},
					children: (detail) => [createComponent(Show, {
						get when() {
							return detail().cleanup.length > 0;
						},
						get children() {
							var _el$23 = _tmpl$0(), _el$25 = _el$23.firstChild.nextSibling;
							insert(_el$25, createComponent(For, {
								get each() {
									return detail().cleanup;
								},
								children: (line) => (() => {
									var _el$29 = _tmpl$10();
									insert(_el$29, line);
									return _el$29;
								})()
							}));
							return _el$23;
						}
					}), (() => {
						var _el$26 = _tmpl$1(), _el$28 = _el$26.firstChild.nextSibling;
						insert(_el$28, createComponent(For, {
							get each() {
								return detail().technical;
							},
							children: (item) => [(() => {
								var _el$30 = _tmpl$11();
								insert(_el$30, () => item.label);
								return _el$30;
							})(), (() => {
								var _el$31 = _tmpl$12(), _el$32 = _el$31.firstChild;
								insert(_el$32, () => item.value);
								insert(_el$31, createComponent(CopyValue, {
									get value() {
										return item.value;
									},
									get label() {
										return `Copy ${item.label}`;
									}
								}), null);
								return _el$31;
							})()]
						}));
						return _el$26;
					})()]
				}), null);
				insert(_el$19, createComponent(Show, {
					get when() {
						return memo(() => !!setup())() && loginRecoveryAvailable();
					},
					get children() {
						var _el$21 = _tmpl$7();
						_el$21.$$click = () => {
							runSetup(login, "Signing in to AWS and discovering FOCUS exports…");
						};
						createRenderEffect(() => _el$21.disabled = !identity() || busy());
						return _el$21;
					}
				}), null);
				return _el$19;
			})()
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return operationRestartGuidance(operation(), restartCommand()).required;
			},
			get children() {
				var _el$0 = _tmpl$3(), _el$12 = _el$0.firstChild.nextSibling.nextSibling.firstChild;
				insert(_el$12, createComponent(Show, {
					get when() {
						return operationRestartGuidance(operation(), restartCommand()).command;
					},
					get fallback() {
						return "Restart the OpsCanvas service using the same executable that started this daemon.";
					},
					children: (command) => [
						"Open a terminal and run ",
						(() => {
							var _el$33 = _tmpl$13();
							insert(_el$33, command);
							return _el$33;
						})(),
						"."
					]
				}));
				return _el$0;
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return !setup();
			},
			get fallback() {
				return createComponent(SetupFlow, {
					get step() {
						return step();
					},
					setStep,
					get provider() {
						return provider();
					},
					get repairing() {
						return memo(() => sourceId() !== void 0)() && sources().find((source) => source.id === sourceId())?.stage !== "configuring";
					},
					get offerNewAzureExport() {
						return azureOffersNewExport(sources().find((source) => source.id === sourceId()), azureExports());
					},
					get offerNewAwsExport() {
						return awsResumesNewExport(sources().find((source) => source.id === sourceId()));
					},
					get azureStack() {
						return sources().find((source) => source.id === sourceId())?.stack;
					},
					chooseProvider,
					get identities() {
						return identities().filter((candidate) => candidate.provider === provider());
					},
					get azureExports() {
						return azureExports();
					},
					get azureMissingActions() {
						return azureMissingActions();
					},
					get azureUnsupported() {
						return azureUnsupported();
					},
					get identity() {
						return identity();
					},
					setIdentity: changeIdentity,
					get region() {
						return region();
					},
					setRegion,
					get exportName() {
						return exportName();
					},
					setExportName,
					get discoveredExports() {
						return discoveredExports();
					},
					get unsupportedExports() {
						return unsupportedExports();
					},
					get exportChoice() {
						return exportChoice();
					},
					setExportChoice: (choice) => {
						setExportChoice(choice);
						if (!dailyTimeEdited()) {
							const savedTime = savedDailyTimeForExport(sources(), choice);
							if (savedTime !== null) setDailyTime(savedTime);
						}
						resetDestinationOwner();
						resetEncryption();
					},
					get bucketOwnerAccount() {
						return bucketOwnerAccount();
					},
					setBucketOwnerAccount,
					get bucketOwnerSuggestions() {
						return costDestinationAccountSuggestions(verifiedAccount(), identities());
					},
					get encryptionChoice() {
						return encryptionChoice();
					},
					setEncryptionChoice,
					get kmsKeyArn() {
						return kmsKeyArn();
					},
					setKmsKeyArn,
					get encryptionDeclarationReason() {
						return encryptionDeclarationReason();
					},
					get dailyTime() {
						return dailyTime();
					},
					setDailyTime: (value) => {
						setDailyTime(value);
						setDailyTimeEdited(true);
					},
					get preview() {
						return preview();
					},
					get token() {
						return token();
					},
					get operation() {
						return operation();
					},
					get busy() {
						return busy();
					},
					get activity() {
						return activity();
					},
					discover: () => runSetup(discover, provider() === "azure" ? "Verifying the Azure subscription and discovering FOCUS exports…" : "Verifying AWS identity and discovering FOCUS exports…"),
					checkAzurePermissions: () => runSetup(checkAzurePermissions, "Checking Azure permissions…"),
					clearProblem: () => setProblem(null),
					cancelLogin,
					prepare: () => runSetup(prepare, "Verifying AWS access, checking the export destination, and preparing certificates and the CloudFormation template…"),
					confirm: () => runSetup(confirm, "Provisioning AWS resources and saving the daily schedule…"),
					confirmAzure: () => runSetup(confirmAzure, "Creating the Azure export, certificate, and daily schedule…"),
					cancel: () => {
						setProblem(null);
						setSetup(false);
						setStep("account");
						setDiscoveredExports([]);
						setUnsupportedExports([]);
						setExportChoice("");
						setVerifiedAccount("");
						resetDestinationOwner();
						resetEncryption();
					}
				});
			},
			get children() {
				return [
					createComponent(Show, {
						get when() {
							return scheduledSources(sources()).length > 0;
						},
						get fallback() {
							return _tmpl$14();
						},
						get children() {
							var _el$13 = _tmpl$4(), _el$16 = _el$13.firstChild.firstChild.nextSibling;
							insert(_el$16, createComponent(For, {
								get each() {
									return scheduledSources(sources());
								},
								children: (source) => [(() => {
									var _el$35 = _tmpl$15(), _el$36 = _el$35.firstChild, _el$37 = _el$36.firstChild, _el$38 = _el$37.firstChild, _el$39 = _el$38.firstChild, _el$40 = _el$38.nextSibling;
									_el$40.nextSibling;
									var _el$42 = _el$36.nextSibling, _el$43 = _el$42.firstChild, _el$44 = _el$42.nextSibling, _el$45 = _el$44.nextSibling, _el$46 = _el$45.firstChild, _el$47 = _el$46.firstChild, _el$49 = _el$45.nextSibling.firstChild;
									_el$38.$$click = () => {
										toggleHistory(source.id);
									};
									insert(_el$39, () => expandedSources().has(source.id) ? "▾" : "▸");
									insert(_el$40, () => source.cloud === "azure" ? "Azure" : "AWS");
									insert(_el$37, () => source.cloud === "azure" ? "Azure" : "AWS", null);
									insert(_el$42, () => source.setupAccount, _el$43);
									insert(_el$43, createComponent(Show, {
										get when() {
											return source.consoleUrl;
										},
										get fallback() {
											return [memo(() => source.export.name), createComponent(Show, {
												get when() {
													return source.export.arn;
												},
												children: (arn) => createComponent(CopyValue, {
													get value() {
														return arn();
													},
													label: "Copy export reference"
												})
											})];
										},
										children: (url) => (() => {
											var _el$71 = _tmpl$17(), _el$72 = _el$71.firstChild;
											insert(_el$71, () => source.export.name, _el$72);
											createRenderEffect((_p$) => {
												var _v$8 = url(), _v$9 = `Open ${source.export.name} in the ${source.cloud === "azure" ? "Azure portal" : "AWS console"} (opens in a new tab)`, _v$0 = `Open export in the ${source.cloud === "azure" ? "Azure portal" : "AWS console"} (new tab)`;
												_v$8 !== _p$.e && setAttribute(_el$71, "href", _p$.e = _v$8);
												_v$9 !== _p$.t && setAttribute(_el$71, "aria-label", _p$.t = _v$9);
												_v$0 !== _p$.a && setAttribute(_el$71, "title", _p$.a = _v$0);
												return _p$;
											}, {
												e: void 0,
												t: void 0,
												a: void 0
											});
											return _el$71;
										})()
									}));
									insert(_el$44, () => source.export.timeGranularity?.toLowerCase() ?? "pending");
									insert(_el$45, () => nextCheckLabel(source), _el$46);
									insert(_el$46, () => costSourceStateLabel(source), _el$47);
									_el$49.$$click = (event) => {
										if (costScheduleRowAction(source) === "enable") runSetup(() => enableSchedule(source), "Enabling the local cost schedule…");
										else openScheduleEditor(source, event.currentTarget);
									};
									insert(_el$49, () => costScheduleRowAction(source) === "enable" ? "Enable" : "Edit");
									createRenderEffect((_p$) => {
										var _v$ = !!expandedSources().has(source.id), _v$2 = expandedSources().has(source.id), _v$3 = `cost-history-${source.id}`, _v$4 = `${expandedSources().has(source.id) ? "Hide" : "Show"} history and actions for account ${source.setupAccount}, ${source.export.name}`;
										_v$ !== _p$.e && _el$35.classList.toggle("cost-row-expanded", _p$.e = _v$);
										_v$2 !== _p$.t && setAttribute(_el$38, "aria-expanded", _p$.t = _v$2);
										_v$3 !== _p$.a && setAttribute(_el$38, "aria-controls", _p$.a = _v$3);
										_v$4 !== _p$.o && setAttribute(_el$38, "aria-label", _p$.o = _v$4);
										return _p$;
									}, {
										e: void 0,
										t: void 0,
										a: void 0,
										o: void 0
									});
									return _el$35;
								})(), (() => {
									var _el$50 = _tmpl$16(), _el$53 = _el$50.firstChild.firstChild.firstChild, _el$57 = _el$53.firstChild.nextSibling;
									_el$57.nextSibling;
									var _el$58 = _el$53.nextSibling, _el$60 = _el$58.firstChild.nextSibling, _el$62 = _el$60.nextSibling.nextSibling, _el$64 = _el$62.nextSibling.nextSibling, _el$66 = _el$64.nextSibling.nextSibling, _el$67 = _el$58.nextSibling, _el$69 = _el$67.nextSibling.firstChild, _el$70 = _el$69.nextSibling;
									insert(_el$53, () => source.cloud === "azure" ? "Azure" : "AWS", _el$57);
									insert(_el$60, () => outcomeTime(source));
									insert(_el$62, (() => {
										var _c$2 = memo(() => !!source.latestSuccess);
										return () => _c$2() ? formatCheckTime(source.latestSuccess.checkedAt) : "No successful download yet";
									})());
									insert(_el$64, (() => {
										var _c$3 = memo(() => !!source.latestScheduledSuccess);
										return () => _c$3() ? formatCheckTime(source.latestScheduledSuccess.checkedAt) : "No scheduled download recorded yet";
									})());
									insert(_el$66, (() => {
										var _c$4 = memo(() => !!source.latestFailure);
										return () => _c$4() ? `${source.latestFailure.failure.message} (${formatCheckTime(source.latestFailure.checkedAt)})` : "None";
									})());
									insert(_el$67, () => source.readiness.reasons.map((reason) => source.cloud === "azure" && reason === "first_delivery_pending" ? "Waiting for Azure to deliver the first export." : readinessReasonLabel(reason)).join(" "));
									_el$69.$$click = () => void runSetup(() => startSourceOperation(costSourceCheckPath(source.id), "download the latest available cost export"), "Downloading the latest available cost export…");
									_el$70.$$click = () => void startSourceOperation(costSourceDisablePath(source.id), "disable the local cost schedule");
									createRenderEffect((_p$) => {
										var _v$5 = `cost-history-${source.id}`, _v$6 = !expandedSources().has(source.id), _v$7 = busy();
										_v$5 !== _p$.e && setAttribute(_el$50, "id", _p$.e = _v$5);
										_v$6 !== _p$.t && (_el$50.hidden = _p$.t = _v$6);
										_v$7 !== _p$.a && (_el$69.disabled = _p$.a = _v$7);
										return _p$;
									}, {
										e: void 0,
										t: void 0,
										a: void 0
									});
									return _el$50;
								})()]
							}));
							return _el$13;
						}
					}),
					createComponent(Show, {
						get when() {
							return recoverySources(sources()).length > 0;
						},
						get children() {
							var _el$17 = _tmpl$5();
							_el$17.firstChild;
							insert(_el$17, createComponent(For, {
								get each() {
									return recoverySources(sources());
								},
								children: (source) => (() => {
									var _el$73 = _tmpl$18(), _el$74 = _el$73.firstChild, _el$75 = _el$74.firstChild, _el$77 = _el$75.nextSibling;
									_el$77.nextSibling;
									var _el$78 = _el$74.nextSibling;
									insert(_el$74, () => source.export.name, _el$75);
									insert(_el$74, () => source.setupAccount, _el$77);
									_el$78.$$click = () => {
										repair(source);
									};
									return _el$73;
								})()
							}), null);
							return _el$17;
						}
					}),
					createComponent(Show, {
						get when() {
							return scheduleEditor();
						},
						children: (editor) => createComponent(ScheduleModal, {
							get editor() {
								return editor();
							},
							get value() {
								return scheduleTime();
							},
							setValue: setScheduleTime,
							save: saveSchedule,
							disable: () => {
								const id = editor().source.id;
								closeScheduleEditor();
								startSourceOperation(costSourceDisablePath(id), "disable the local cost schedule");
							},
							cancel: closeScheduleEditor
						})
					})
				];
			}
		}), null);
		return _el$;
	})();
}
function ScheduleModal(props) {
	let dialog;
	onMount(() => dialog?.showModal());
	onCleanup(() => {
		if (dialog?.open) dialog.close();
	});
	const source = () => props.editor.source;
	return (() => {
		var _el$79 = _tmpl$19(), _el$81 = _el$79.firstChild.nextSibling, _el$83 = _el$81.firstChild.nextSibling, _el$85 = _el$83.nextSibling.nextSibling, _el$87 = _el$85.nextSibling.nextSibling, _el$89 = _el$87.nextSibling.nextSibling, _el$91 = _el$89.nextSibling.nextSibling, _el$92 = _el$81.nextSibling, _el$94 = _el$92.firstChild.nextSibling, _el$95 = _el$92.nextSibling, _el$99 = _el$95.firstChild.nextSibling, _el$100 = _el$99.nextSibling.nextSibling;
		_el$100.nextSibling;
		var _el$102 = _el$95.nextSibling.firstChild, _el$103 = _el$102.nextSibling, _el$104 = _el$103.nextSibling;
		_el$79.addEventListener("cancel", (event) => {
			event.preventDefault();
			props.cancel();
		});
		var _ref$2 = dialog;
		typeof _ref$2 === "function" ? use(_ref$2, _el$79) : dialog = _el$79;
		insert(_el$83, () => source().cloud === "azure" ? "Azure" : "AWS");
		insert(_el$85, () => source().setupAccount);
		insert(_el$87, () => source().export.name);
		insert(_el$89, () => source().export.timeGranularity?.toLowerCase() ?? "pending");
		insert(_el$91, () => nextCheckLabel(source()));
		_el$94.$$input = (event) => props.setValue(event.currentTarget.value);
		insert(_el$95, () => Intl.DateTimeFormat().resolvedOptions().timeZone, _el$99);
		insert(_el$95, () => source().schedule?.catchUp ?? "unknown", _el$100);
		addEventListener(_el$102, "click", props.disable, true);
		addEventListener(_el$103, "click", props.cancel, true);
		_el$104.$$click = () => void props.save();
		createRenderEffect((_p$) => {
			var _v$1 = `${String(props.editor.placement.left)}px`, _v$10 = `${String(props.editor.placement.top)}px`, _v$11 = `${String(props.editor.placement.width)}px`, _v$12 = !props.value;
			_v$1 !== _p$.e && setStyleProperty(_el$79, "left", _p$.e = _v$1);
			_v$10 !== _p$.t && setStyleProperty(_el$79, "top", _p$.t = _v$10);
			_v$11 !== _p$.a && setStyleProperty(_el$79, "width", _p$.a = _v$11);
			_v$12 !== _p$.o && (_el$104.disabled = _p$.o = _v$12);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0
		});
		createRenderEffect(() => _el$94.value = props.value);
		return _el$79;
	})();
}
function CopyValue(props) {
	const [status, setStatus] = createSignal(props.label);
	let resetTimer;
	onCleanup(() => {
		clearTimeout(resetTimer);
	});
	return (() => {
		var _el$105 = _tmpl$20(), _el$106 = _el$105.firstChild, _el$107 = _el$106.nextSibling;
		_el$106.$$click = () => {
			navigator.clipboard.writeText(props.value).then(() => {
				setStatus("Copied");
				clearTimeout(resetTimer);
				resetTimer = setTimeout(() => setStatus(props.label), 2e3);
			}, () => setStatus("Copy failed. Try again."));
		};
		insert(_el$106, createComponent(CopyIcon, {}));
		insert(_el$107, status);
		createRenderEffect(() => setAttribute(_el$106, "aria-label", status()));
		return _el$105;
	})();
}
function nextCheckLabel(source) {
	if (source.readiness.state === "disabled") return "Disabled";
	const nextRunAt = source.schedule?.nextRunAt;
	return nextRunAt ? formatCheckTime(nextRunAt) : "Not scheduled";
}
function AzureReview(props) {
	const sendRequest = useWorkspace().send;
	const [openingTemplate, setOpeningTemplate] = createSignal(false);
	const [templateMessage, setTemplateMessage] = createSignal();
	async function openTemplatePreview() {
		if (openingTemplate()) return;
		setOpeningTemplate(true);
		setTemplateMessage("Opening ARM JSON preview in your text editor…");
		try {
			const opened = await sendRequest({
				method: "POST",
				path: COST_SETUP_AZURE_TEMPLATE_OPEN_PATH,
				schema: costTemplateOpenedSchema,
				attempted: "open the Azure ARM template preview",
				timeoutMs: 1e4,
				body: {
					identity: {
						provider: "azure",
						selector: props.identity
					},
					region: "eastus"
				}
			});
			setTemplateMessage(opened.ok ? "ARM template preview opened in your text editor. Confirm supplies the principal object ID. Editing this copy does not change deployment." : opened.error.message);
		} finally {
			setOpeningTemplate(false);
		}
	}
	const selected = () => props.azureExports.find((item) => item.name === props.exportChoice);
	const creating = () => props.exportChoice === AZURE_NEW_EXPORT;
	const stackName = () => creating() && !props.repairing ? azureCostStackName(props.identity) : props.azureStack?.id?.toLowerCase().includes("/microsoft.resources/deploymentstacks/") ? props.azureStack.name : null;
	const lines = () => {
		if (creating()) {
			const names = azureCostResourceNames(props.identity);
			return azureCostReviewLines({
				repairing: props.repairing,
				createExport: true,
				subscriptionId: props.identity,
				exportName: names.exportName,
				storageAccount: names.storageAccount,
				container: names.container
			});
		}
		const item = selected();
		if (item === void 0) return [];
		return azureCostReviewLines({
			repairing: props.repairing,
			createExport: false,
			subscriptionId: props.identity,
			exportName: item.name,
			storageAccount: item.storageAccount,
			container: item.container
		});
	};
	const permissionProblem = () => azureReviewPermissionProblem(props.azureMissingActions, creating(), props.repairing);
	const permissionsConfirmed = () => azureBlockedSetupActions(props.azureMissingActions, creating()).length === 0;
	return [
		_tmpl$21(),
		createComponent(Show, {
			get when() {
				return lines().length > 0;
			},
			get fallback() {
				return _tmpl$30();
			},
			get children() {
				return [
					_tmpl$22(),
					createComponent(Show, {
						get when() {
							return stackName();
						},
						children: (name) => (() => {
							var _el$154 = _tmpl$31();
							insert(_el$154, createComponent(Show, {
								get when() {
									return props.azureStack?.id;
								},
								get fallback() {
									return ["Planned deployment stack: ", (() => {
										var _el$155 = _tmpl$32(), _el$156 = _el$155.firstChild;
										_el$155.$$click = () => void openTemplatePreview();
										insert(_el$155, name, _el$156);
										createRenderEffect(() => _el$155.disabled = openingTemplate() || props.busy);
										return _el$155;
									})()];
								},
								children: (id) => (() => {
									var _el$157 = _tmpl$33();
									insert(_el$157, name);
									createRenderEffect(() => setAttribute(_el$157, "href", `https://portal.azure.com/#resource${id()}/overview`));
									return _el$157;
								})()
							}));
							return _el$154;
						})()
					}),
					createComponent(Show, {
						get when() {
							return templateMessage();
						},
						children: (message) => (() => {
							var _el$158 = _tmpl$34();
							insert(_el$158, message);
							return _el$158;
						})()
					}),
					(() => {
						var _el$110 = _tmpl$23();
						insert(_el$110, () => creating() && !props.repairing ? "Resources this setup creates" : "Resources this setup uses");
						return _el$110;
					})(),
					(() => {
						var _el$111 = _tmpl$24(), _el$112 = _el$111.firstChild, _el$114 = _el$112.firstChild.nextSibling, _el$116 = _el$112.nextSibling.nextSibling, _el$118 = _el$116.firstChild.nextSibling, _el$119 = _el$116.nextSibling, _el$121 = _el$119.firstChild.nextSibling, _el$122 = _el$119.nextSibling, _el$124 = _el$122.firstChild.nextSibling, _el$127 = _el$122.nextSibling.firstChild.nextSibling, _el$128 = _el$127.firstChild;
						insert(_el$114, () => props.identity);
						insert(_el$118, (() => {
							var _c$5 = memo(() => !!creating());
							return () => _c$5() ? azureCostResourceNames(props.identity).exportName : selected()?.name;
						})());
						insert(_el$121, (() => {
							var _c$6 = memo(() => !!creating());
							return () => _c$6() ? azureCostResourceNames(props.identity).storageAccount : selected()?.storageAccount;
						})());
						insert(_el$124, (() => {
							var _c$7 = memo(() => !!creating());
							return () => _c$7() ? azureCostResourceNames(props.identity).container : selected()?.container;
						})());
						insert(_el$127, () => props.dailyTime, _el$128);
						return _el$111;
					})(),
					_tmpl$25(),
					(() => {
						var _el$130 = _tmpl$28(), _el$131 = _el$130.firstChild, _el$133 = _el$131.firstChild.nextSibling, _el$134 = _el$131.nextSibling, _el$136 = _el$134.firstChild.nextSibling, _el$137 = _el$136.firstChild, _el$140 = _el$134.nextSibling.firstChild.nextSibling;
						insert(_el$133, () => lines()[1]);
						insert(_el$136, () => lines()[2], _el$137);
						insert(_el$136, () => lines()[3], null);
						insert(_el$140, () => lines()[4]);
						insert(_el$130, createComponent(Show, {
							get when() {
								return permissionsConfirmed();
							},
							get fallback() {
								return createComponent(Show, {
									get when() {
										return permissionProblem() === null;
									},
									get children() {
										var _el$159 = _tmpl$26(), _el$161 = _el$159.firstChild.nextSibling;
										insert(_el$161, () => lines()[5], null);
										insert(_el$161, createComponent(Show, {
											get when() {
												return memo(() => !!creating())() && !props.repairing;
											},
											children: " New export setup also requires permission to manage deployment stacks."
										}), null);
										return _el$159;
									}
								});
							},
							get children() {
								var _el$141 = _tmpl$26(), _el$143 = _el$141.firstChild.nextSibling;
								insert(_el$143, () => azureConfirmedSetupMessage(creating()));
								return _el$141;
							}
						}), null);
						insert(_el$130, createComponent(Show, {
							get when() {
								return props.repairing;
							},
							get children() {
								var _el$144 = _tmpl$27(), _el$146 = _el$144.firstChild.nextSibling, _el$149 = _el$146.firstChild.nextSibling;
								_el$149.nextSibling;
								insert(_el$146, createComponent(Show, {
									get when() {
										return stackName();
									},
									children: " Its deployment stack will not be redeployed or deleted."
								}), _el$149);
								return _el$144;
							}
						}), null);
						return _el$130;
					})()
				];
			}
		}),
		(() => {
			var _el$150 = _tmpl$29(), _el$151 = _el$150.firstChild, _el$152 = _el$151.nextSibling;
			_el$151.$$click = () => {
				props.clearProblem();
				props.setStep("export");
			};
			_el$152.$$click = () => {
				props.confirmAzure();
			};
			createRenderEffect(() => _el$152.disabled = lines().length === 0 || props.busy || permissionProblem() !== null);
			return _el$150;
		})()
	];
}
function SetupFlow(props) {
	const selectedExport = () => props.discoveredExports.find((item) => item.arn === props.exportChoice);
	const selectionReady = () => selectedCostExport(props.discoveredExports, props.exportChoice, props.exportName, props.bucketOwnerAccount, props.encryptionChoice, props.kmsKeyArn, props.encryptionDeclarationReason !== null) !== null;
	const loginOperation = () => props.operation?.kind === "login" && props.operation.state === "running" ? props.operation : null;
	return (() => {
		var _el$162 = _tmpl$49(), _el$163 = _el$162.firstChild, _el$164 = _el$163.firstChild;
		insert(_el$162, createComponent(Show, {
			get when() {
				return memo(() => !!props.activity)() && props.busy;
			},
			get children() {
				return createComponent(Progress, {
					get busy() {
						return props.busy;
					},
					get message() {
						return props.activity;
					}
				});
			}
		}), _el$163);
		insert(_el$164, createComponent(For, {
			each: [
				"account",
				"export",
				"review"
			],
			children: (item) => (() => {
				var _el$214 = _tmpl$50();
				insert(_el$214, () => item.charAt(0).toUpperCase() + item.slice(1));
				createRenderEffect(() => _el$214.classList.toggle("active", !!(props.step === item)));
				return _el$214;
			})()
		}));
		insert(_el$163, createComponent(Show, {
			get when() {
				return props.step === "account";
			},
			get children() {
				return [
					(() => {
						var _el$165 = _tmpl$9();
						insert(_el$165, () => props.provider === "azure" ? "Select Azure subscription" : "Select AWS identity");
						return _el$165;
					})(),
					(() => {
						var _el$166 = _tmpl$35(), _el$167 = _el$166.firstChild, _el$168 = _el$167.firstChild, _el$170 = _el$167.nextSibling.firstChild;
						_el$168.addEventListener("change", () => {
							props.chooseProvider("aws");
						});
						_el$170.addEventListener("change", () => {
							props.chooseProvider("azure");
						});
						createRenderEffect(() => _el$168.checked = props.provider === "aws");
						createRenderEffect(() => _el$170.checked = props.provider === "azure");
						return _el$166;
					})(),
					(() => {
						var _el$171 = _tmpl$37(), _el$173 = _el$171.firstChild.firstChild;
						_el$173.$$input = (event) => {
							props.setIdentity(event.currentTarget.value);
						};
						insert(_el$173, createComponent(For, {
							get each() {
								return props.identities;
							},
							children: (item) => (() => {
								var _el$215 = _tmpl$51();
								insert(_el$215, (() => {
									var _c$8 = memo(() => props.provider === "azure");
									return () => _c$8() ? memo(() => item.alias === null)() ? item.selector : `${item.alias} (${item.selector})` : item.alias ?? item.selector;
								})());
								createRenderEffect(() => _el$215.value = item.selector);
								return _el$215;
							})()
						}));
						insert(_el$171, createComponent(Show, {
							get when() {
								return loginOperation();
							},
							fallback: null,
							get children() {
								var _el$174 = _tmpl$36();
								_el$174.$$click = () => void props.cancelLogin();
								return _el$174;
							}
						}), null);
						createRenderEffect((_p$) => {
							var _v$13 = props.provider === "azure" ? "Azure subscription" : "AWS identity", _v$14 = loginOperation() !== null;
							_v$13 !== _p$.e && setAttribute(_el$173, "aria-label", _p$.e = _v$13);
							_v$14 !== _p$.t && (_el$173.disabled = _p$.t = _v$14);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						createRenderEffect(() => _el$173.value = props.identity);
						return _el$171;
					})(),
					createComponent(Show, {
						get when() {
							return loginOperation();
						},
						children: (login) => (() => {
							var _el$216 = _tmpl$52();
							insert(_el$216, createComponent(Show, {
								get when() {
									return login().verificationUri;
								},
								children: (uri) => [(() => {
									var _el$217 = _tmpl$53();
									createRenderEffect(() => setAttribute(_el$217, "href", uri()));
									return _el$217;
								})(), " "]
							}), null);
							insert(_el$216, createComponent(Show, {
								get when() {
									return login().userCode;
								},
								children: (code) => [
									"Enter code ",
									(() => {
										var _el$218 = _tmpl$13();
										insert(_el$218, code);
										return _el$218;
									})(),
									"."
								]
							}), null);
							return _el$216;
						})()
					}),
					(() => {
						var _el$175 = _tmpl$38(), _el$176 = _el$175.firstChild, _el$177 = _el$176.nextSibling;
						addEventListener(_el$176, "click", props.cancel, true);
						_el$177.$$click = () => {
							props.discover();
						};
						createRenderEffect((_p$) => {
							var _v$15 = props.busy, _v$16 = !props.identity || props.busy;
							_v$15 !== _p$.e && (_el$176.disabled = _p$.e = _v$15);
							_v$16 !== _p$.t && (_el$177.disabled = _p$.t = _v$16);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						return _el$175;
					})()
				];
			}
		}), null);
		insert(_el$163, createComponent(Show, {
			get when() {
				return memo(() => props.step === "export")() && props.provider === "azure";
			},
			get children() {
				return [
					_tmpl$39(),
					(() => {
						var _el$179 = _tmpl$41();
						_el$179.firstChild;
						insert(_el$179, createComponent(Show, {
							get when() {
								return props.offerNewAzureExport;
							},
							get children() {
								var _el$181 = _tmpl$40(), _el$182 = _el$181.firstChild;
								_el$182.$$input = () => {
									props.setExportChoice(AZURE_NEW_EXPORT);
								};
								_el$182.value = AZURE_NEW_EXPORT;
								createRenderEffect(() => _el$182.checked = props.exportChoice === AZURE_NEW_EXPORT);
								return _el$181;
							}
						}), null);
						insert(_el$179, createComponent(Show, {
							get when() {
								return props.azureExports.length > 0;
							},
							get fallback() {
								return _tmpl$54();
							},
							get children() {
								return createComponent(For, {
									get each() {
										return props.azureExports;
									},
									children: (item) => (() => {
										var _el$220 = _tmpl$55(), _el$221 = _el$220.firstChild, _el$222 = _el$221.nextSibling, _el$223 = _el$222.firstChild, _el$224 = _el$223.firstChild;
										_el$221.$$input = () => {
											props.setExportChoice(item.name);
										};
										insert(_el$222, () => item.name, _el$223);
										insert(_el$223, () => item.storageAccount, _el$224);
										insert(_el$223, () => item.container, null);
										insert(_el$223, (() => {
											var _c$9 = memo(() => item.datasetVersion === null);
											return () => _c$9() ? "" : ` · FOCUS ${item.datasetVersion}`;
										})(), null);
										createRenderEffect(() => _el$221.value = item.name);
										createRenderEffect(() => _el$221.checked = props.exportChoice === item.name);
										return _el$220;
									})()
								});
							}
						}), null);
						return _el$179;
					})(),
					createComponent(Show, {
						get when() {
							return props.azureUnsupported.length > 0;
						},
						get children() {
							var _el$183 = _tmpl$42(), _el$185 = _el$183.firstChild.nextSibling;
							insert(_el$185, createComponent(For, {
								get each() {
									return props.azureUnsupported;
								},
								children: (item) => (() => {
									var _el$225 = _tmpl$56(), _el$226 = _el$225.firstChild, _el$227 = _el$226.nextSibling;
									insert(_el$226, () => item.name);
									insert(_el$227, () => item.reason);
									return _el$225;
								})()
							}));
							return _el$183;
						}
					}),
					(() => {
						var _el$186 = _tmpl$43(), _el$188 = _el$186.firstChild.nextSibling;
						_el$188.$$input = (event) => props.setDailyTime(event.currentTarget.value);
						createRenderEffect(() => _el$188.value = props.dailyTime);
						return _el$186;
					})(),
					(() => {
						var _el$189 = _tmpl$44(), _el$190 = _el$189.firstChild, _el$191 = _el$190.nextSibling;
						_el$190.$$click = () => {
							props.clearProblem();
							props.setStep("account");
						};
						_el$191.$$click = () => {
							props.checkAzurePermissions();
						};
						createRenderEffect(() => _el$191.disabled = props.busy || props.exportChoice !== "azure-new-export" && props.azureExports.every((item) => item.name !== props.exportChoice));
						return _el$189;
					})()
				];
			}
		}), null);
		insert(_el$163, createComponent(Show, {
			get when() {
				return memo(() => props.step === "export")() && props.provider === "aws";
			},
			get children() {
				return [
					_tmpl$39(),
					(() => {
						var _el$193 = _tmpl$46();
						_el$193.firstChild;
						insert(_el$193, createComponent(Show, {
							get when() {
								return props.discoveredExports.length > 0;
							},
							get children() {
								return createComponent(For, {
									get each() {
										return props.discoveredExports;
									},
									children: (item) => (() => {
										var _el$228 = _tmpl$57(), _el$229 = _el$228.firstChild, _el$230 = _el$229.nextSibling, _el$233 = _el$230.nextSibling, _el$234 = _el$233.nextSibling.nextSibling;
										_el$234.nextSibling;
										_el$229.$$input = () => {
											props.setExportChoice(item.arn);
										};
										insert(_el$228, () => item.name, _el$230);
										insert(_el$228, () => item.timeGranularity.toLowerCase(), _el$233);
										insert(_el$228, () => item.bucket, _el$234);
										insert(_el$228, () => item.prefix, null);
										createRenderEffect(() => _el$229.value = item.arn);
										createRenderEffect(() => _el$229.checked = props.exportChoice === item.arn);
										return _el$228;
									})()
								});
							}
						}), null);
						insert(_el$193, createComponent(Show, {
							get when() {
								return props.discoveredExports.length === 0 || props.offerNewAwsExport;
							},
							get children() {
								var _el$195 = _tmpl$45(), _el$196 = _el$195.firstChild;
								_el$196.$$input = () => {
									props.setExportChoice("new");
								};
								createRenderEffect(() => _el$196.checked = props.exportChoice === "new");
								return _el$195;
							}
						}), null);
						return _el$193;
					})(),
					createComponent(Show, {
						get when() {
							return props.unsupportedExports.length > 0;
						},
						get children() {
							var _el$197 = _tmpl$42(), _el$199 = _el$197.firstChild.nextSibling;
							insert(_el$199, createComponent(For, {
								get each() {
									return props.unsupportedExports;
								},
								children: (item) => (() => {
									var _el$235 = _tmpl$56(), _el$236 = _el$235.firstChild, _el$237 = _el$236.nextSibling;
									insert(_el$236, () => item.name);
									insert(_el$237, () => item.schema, null);
									insert(_el$237, createComponent(Show, {
										get when() {
											return item.format;
										},
										children: (format) => [" · ", memo(format)]
									}), null);
									return _el$235;
								})()
							}));
							return _el$197;
						}
					}),
					createComponent(Show, {
						get when() {
							return props.exportChoice === "new";
						},
						get children() {
							return [_tmpl$47(), (() => {
								var _el$201 = _tmpl$48(), _el$202 = _el$201.firstChild, _el$204 = _el$202.firstChild.nextSibling, _el$207 = _el$202.nextSibling.firstChild.nextSibling;
								_el$204.$$input = (event) => props.setExportName(event.currentTarget.value);
								_el$207.$$input = (event) => props.setRegion(event.currentTarget.value);
								createRenderEffect(() => _el$204.value = props.exportName);
								createRenderEffect(() => _el$207.value = props.region);
								return _el$201;
							})()];
						}
					}),
					createComponent(Show, {
						get when() {
							return selectedExport();
						},
						children: (selected) => [createComponent(Show, {
							get when() {
								return selected().destinationAccount === null;
							},
							get children() {
								return createComponent(DestinationAccountField, {
									get account() {
										return props.bucketOwnerAccount;
									},
									get setAccount() {
										return props.setBucketOwnerAccount;
									},
									get suggestions() {
										return props.bucketOwnerSuggestions;
									}
								});
							}
						}), createComponent(Show, {
							get when() {
								return props.encryptionDeclarationReason;
							},
							get children() {
								return createComponent(EncryptionFields, {
									get source() {
										return selected();
									},
									get choice() {
										return props.encryptionChoice;
									},
									get setChoice() {
										return props.setEncryptionChoice;
									},
									get keyArn() {
										return props.kmsKeyArn;
									},
									get setKeyArn() {
										return props.setKmsKeyArn;
									},
									get valid() {
										return selectionReady();
									},
									get declarationReason() {
										return props.encryptionDeclarationReason;
									}
								});
							}
						})]
					}),
					(() => {
						var _el$208 = _tmpl$43(), _el$210 = _el$208.firstChild.nextSibling;
						_el$210.$$input = (event) => props.setDailyTime(event.currentTarget.value);
						createRenderEffect(() => _el$210.value = props.dailyTime);
						return _el$208;
					})(),
					(() => {
						var _el$211 = _tmpl$44(), _el$212 = _el$211.firstChild, _el$213 = _el$212.nextSibling;
						_el$212.$$click = () => {
							props.clearProblem();
							props.setStep("account");
						};
						_el$213.$$click = () => void props.prepare();
						createRenderEffect(() => _el$213.disabled = !selectionReady());
						return _el$211;
					})()
				];
			}
		}), null);
		insert(_el$163, createComponent(Show, {
			get when() {
				return memo(() => props.step === "review")() && props.provider === "azure";
			},
			get children() {
				return createComponent(AzureReview, props);
			}
		}), null);
		insert(_el$163, createComponent(Show, {
			get when() {
				return memo(() => !!(props.step === "review" && props.provider === "aws"))() ? props.preview : null;
			},
			children: (preview) => createComponent(Show, {
				get when() {
					return props.token;
				},
				children: (token) => createComponent(ReviewStep, mergeProps(props, {
					get preview() {
						return preview();
					},
					get token() {
						return token();
					}
				}))
			})
		}), null);
		createRenderEffect((_p$) => {
			var _v$17 = props.busy, _v$18 = props.busy && loginOperation() === null;
			_v$17 !== _p$.e && setAttribute(_el$162, "aria-busy", _p$.e = _v$17);
			_v$18 !== _p$.t && (_el$163.disabled = _p$.t = _v$18);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$162;
	})();
}
function DestinationAccountField(props) {
	const invalid = () => props.account.length > 0 && !isCostDestinationAccount(props.account);
	return (() => {
		var _el$238 = _tmpl$59(), _el$243 = _el$238.firstChild.nextSibling.nextSibling.firstChild.nextSibling;
		_el$243.$$input = (event) => props.setAccount(event.currentTarget.value);
		insert(_el$238, createComponent(Show, {
			get when() {
				return props.suggestions.length > 0;
			},
			get children() {
				var _el$244 = _tmpl$58();
				insert(_el$244, createComponent(For, {
					get each() {
						return props.suggestions;
					},
					children: (suggestion) => (() => {
						var _el$245 = _tmpl$60(), _el$246 = _el$245.firstChild, _el$247 = _el$246.nextSibling;
						_el$245.$$click = () => props.setAccount(suggestion.accountId);
						insert(_el$246, () => suggestion.accountId);
						insert(_el$247, () => suggestion.description);
						return _el$245;
					})()
				}));
				return _el$244;
			}
		}), null);
		createRenderEffect(() => setAttribute(_el$243, "aria-invalid", invalid()));
		createRenderEffect(() => _el$243.value = props.account);
		return _el$238;
	})();
}
function EncryptionFields(props) {
	return (() => {
		var _el$248 = _tmpl$61();
		_el$248.firstChild;
		insert(_el$248, createComponent(Show, {
			get when() {
				return props.declarationReason;
			},
			children: (reason) => [
				(() => {
					var _el$250 = _tmpl$62(), _el$251 = _el$250.firstChild;
					insert(_el$250, () => encryptionInspectionReason(reason()), _el$251);
					return _el$250;
				})(),
				(() => {
					var _el$252 = _tmpl$63(), _el$253 = _el$252.firstChild;
					_el$253.addEventListener("change", () => props.setChoice("kms"));
					createRenderEffect(() => _el$253.checked = props.choice === "kms");
					return _el$252;
				})(),
				(() => {
					var _el$254 = _tmpl$64(), _el$255 = _el$254.firstChild;
					_el$255.addEventListener("change", () => props.setChoice("no-kms"));
					createRenderEffect(() => _el$255.checked = props.choice === "no-kms");
					return _el$254;
				})(),
				createComponent(Show, {
					get when() {
						return props.choice === "kms";
					},
					get children() {
						return [(() => {
							var _el$256 = _tmpl$65(), _el$258 = _el$256.firstChild.nextSibling;
							_el$258.$$input = (event) => props.setKeyArn(event.currentTarget.value);
							createRenderEffect(() => setAttribute(_el$258, "aria-invalid", !props.valid));
							createRenderEffect(() => _el$258.value = props.keyArn);
							return _el$256;
						})(), (() => {
							var _el$259 = _tmpl$66(), _el$262 = _el$259.firstChild.nextSibling;
							_el$262.nextSibling;
							insert(_el$259, () => props.source.region, _el$262);
							return _el$259;
						})()];
					}
				})
			]
		}), null);
		return _el$248;
	})();
}
function ReviewStep(props) {
	const sendRequest = useWorkspace().send;
	const [openingTemplate, setOpeningTemplate] = createSignal(false);
	const [templateMessage, setTemplateMessage] = createSignal();
	async function openTemplate() {
		if (openingTemplate()) return;
		setOpeningTemplate(true);
		setTemplateMessage("Opening YAML in your default viewer…");
		try {
			const opened = await sendRequest({
				method: "POST",
				path: costPreparationTemplateOpenPath(props.token),
				schema: costTemplateOpenedSchema,
				attempted: "open the reviewed CloudFormation YAML",
				timeoutMs: 1e4
			});
			setTemplateMessage(opened.ok ? "YAML sent to your default viewer. Changes to this review copy do not change the prepared stack." : opened.error.message);
		} finally {
			setOpeningTemplate(false);
		}
	}
	return [
		_tmpl$21(),
		(() => {
			var _el$264 = _tmpl$67();
			insert(_el$264, () => costReviewSummary(props.preview.mode));
			return _el$264;
		})(),
		(() => {
			var _el$265 = _tmpl$68(), _el$266 = _el$265.firstChild, _el$267 = _el$266.firstChild;
			_el$266.$$click = () => void openTemplate();
			insert(_el$266, () => props.preview.stackName, _el$267);
			createRenderEffect(() => _el$266.disabled = openingTemplate());
			return _el$265;
		})(),
		createComponent(Show, {
			get when() {
				return templateMessage();
			},
			children: (message) => (() => {
				var _el$305 = _tmpl$34();
				insert(_el$305, message);
				return _el$305;
			})()
		}),
		(() => {
			var _el$268 = _tmpl$23();
			insert(_el$268, () => props.preview.mode === "reuse-export" ? "Resources this setup uses" : "Resources this setup creates");
			return _el$268;
		})(),
		(() => {
			var _el$269 = _tmpl$69(), _el$270 = _el$269.firstChild, _el$272 = _el$270.firstChild.nextSibling, _el$273 = _el$270.nextSibling, _el$275 = _el$273.firstChild.nextSibling, _el$276 = _el$273.nextSibling, _el$278 = _el$276.firstChild.nextSibling, _el$279 = _el$276.nextSibling, _el$281 = _el$279.firstChild.nextSibling, _el$282 = _el$279.nextSibling, _el$284 = _el$282.firstChild.nextSibling, _el$287 = _el$282.nextSibling.firstChild.nextSibling, _el$288 = _el$287.firstChild;
			insert(_el$272, () => props.identities.find((item) => item.selector === props.identity)?.alias ?? props.identity);
			insert(_el$275, () => props.preview.account);
			insert(_el$278, () => props.preview.export.name);
			insert(_el$281, () => props.preview.export.region);
			insert(_el$284, () => props.preview.export.timeGranularity.toLowerCase());
			insert(_el$287, () => String(props.preview.dailyTime.hour).padStart(2, "0"), _el$288);
			insert(_el$287, () => String(props.preview.dailyTime.minute).padStart(2, "0"), null);
			return _el$269;
		})(),
		_tmpl$25(),
		(() => {
			var _el$290 = _tmpl$71(), _el$292 = _el$290.firstChild.nextSibling, _el$294 = _el$292.firstChild.nextSibling, _el$298 = _el$292.nextSibling.firstChild.nextSibling.firstChild;
			insert(_el$294, () => props.preview.export.kmsKeyArn ?? "Does not use AWS KMS", null);
			insert(_el$294, createComponent(Show, {
				get when() {
					return props.preview.encryptionEvidence;
				},
				children: (evidence) => [
					" · ",
					memo(() => memo(() => evidence().basis === "detected")() ? evidence().source === "bucket-default" ? "Detected from bucket defaults; access will be checked when the first export arrives" : "Detected from an export object" : "Provided by you; object inspection unavailable"),
					createComponent(Show, {
						get when() {
							return evidence().inspectionReason;
						},
						children: (reason) => ` · ${encryptionInspectionReason(reason())}`
					})
				]
			}), null);
			insert(_el$298, createComponent(For, {
				get each() {
					return props.preview.permissions;
				},
				children: (permission) => (() => {
					var _el$306 = _tmpl$10();
					insert(_el$306, permission);
					return _el$306;
				})()
			}));
			insert(_el$290, createComponent(Show, {
				get when() {
					return props.preview.replacesCredentials;
				},
				get children() {
					var _el$299 = _tmpl$70(), _el$301 = _el$299.firstChild.nextSibling;
					insert(_el$301, () => props.preview.replacementDowntime);
					return _el$299;
				}
			}), null);
			return _el$290;
		})(),
		(() => {
			var _el$302 = _tmpl$72(), _el$303 = _el$302.firstChild, _el$304 = _el$303.nextSibling;
			_el$303.$$click = () => {
				props.clearProblem();
				props.setStep("export");
			};
			_el$304.$$click = () => void props.confirm();
			insert(_el$304, () => reviewActionLabel(props.preview.mode));
			return _el$302;
		})()
	];
}
function formatCheckTime(value) {
	return new Date(value).toLocaleString(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function readinessReasonLabel(reason) {
	return {
		first_delivery_pending: "Waiting for AWS to deliver the first export.",
		source_configuring: "Source setup is in progress.",
		source_disabled: "This cost schedule is disabled.",
		schedule_not_registered: "Set up a schedule to enable automatic checks.",
		schedule_not_found: "The saved schedule could not be found. Edit the schedule to restore it.",
		schedule_inspection_failed: "Could not verify the schedule.",
		schedule_inspection_timed_out: "Verifying the schedule timed out.",
		schedule_disabled: "Automatic checks are disabled.",
		schedule_mismatch: "The installed schedule differs from the saved settings. Edit the schedule to update it.",
		next_run_unavailable: "The next check time is unavailable.",
		certificate_missing: "The access certificate is missing. Set up access again.",
		certificate_invalid: "The access certificate is invalid. Set up access again.",
		certificate_observation_invalid: "Could not verify the access certificate.",
		certificate_mismatch: "The access certificate does not match this source. Set up access again.",
		certificate_not_yet_valid: "The access certificate is not yet valid.",
		certificate_expired: "The access certificate has expired. Renew access.",
		authentication_failed: "The OpsCanvas certificate could not authenticate. Repair this source's access.",
		export_renewal_required: "Review and extend the export recurrence in Azure, then repair setup to verify its new end date.",
		authorization_failed: "The OpsCanvas application cannot read the export container. Restore Storage Blob Data Reader, then run a check.",
		certificate_expires_before_next_run: "The access certificate expires before the next check. Renew access.",
		success_binding_mismatch: "The last successful download used earlier source settings. Run a check to verify the current settings."
	}[reason] ?? reason;
}
function outcomeTime(source) {
	const outcome = source.latestOutcome;
	if (outcome === null) return "None";
	const date = outcome.outcome === "succeeded" ? outcome.success.checkedAt : outcome.checkedAt;
	const trigger = outcome.outcome === "succeeded" ? outcome.success.trigger : outcome.trigger;
	const labels = {
		succeeded: "Succeeded",
		waiting_for_delivery: source.cloud === "azure" ? "Waiting for Azure delivery" : "Waiting for AWS delivery",
		action_required: "Action required",
		uncertain: "Result uncertain",
		failed: "Failed"
	};
	return `${formatCheckTime(date)} · ${trigger === "scheduled" ? "Scheduled" : "Manual"} · ${labels[outcome.outcome]}`;
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20, _tmpl$21, _tmpl$22, _tmpl$23, _tmpl$24, _tmpl$25, _tmpl$26, _tmpl$27, _tmpl$28, _tmpl$29, _tmpl$30, _tmpl$31, _tmpl$32, _tmpl$33, _tmpl$34, _tmpl$35, _tmpl$36, _tmpl$37, _tmpl$38, _tmpl$39, _tmpl$40, _tmpl$41, _tmpl$42, _tmpl$43, _tmpl$44, _tmpl$45, _tmpl$46, _tmpl$47, _tmpl$48, _tmpl$49, _tmpl$50, _tmpl$51, _tmpl$52, _tmpl$53, _tmpl$54, _tmpl$55, _tmpl$56, _tmpl$57, _tmpl$58, _tmpl$59, _tmpl$60, _tmpl$61, _tmpl$62, _tmpl$63, _tmpl$64, _tmpl$65, _tmpl$66, _tmpl$67, _tmpl$68, _tmpl$69, _tmpl$70, _tmpl$71, _tmpl$72;
function init_cost_page$1() {
	return (init_cost_page$1 = __esmMin((() => {
		init_web();
		init_components();
		init_solid();
		init_src();
		init_workspace_context();
		init_cost_page_state();
		init_cost_operation_poll();
		_tmpl$ = /*#__PURE__*/ template(`<p class=cost-intro>Manage when OpsCanvas syncs your cost and usage exports. Times are local.`);
		_tmpl$2 = /*#__PURE__*/ template(`<div class=cost-add-source><button class=cost-primary>Setup export`);
		_tmpl$3 = /*#__PURE__*/ template(`<section class=cost-alert role=alert><p>This cost operation exceeded its time limit. OpsCanvas is still blocking conflicting cost changes until its worker finishes cleanup.</p><p>If cleanup does not finish, recover it in this order:</p><ol><li></li><li>Reload Cost and Usage.</li><li>Retry the check or setup action. An interrupted CloudFormation operation will reconcile the same stack.`);
		_tmpl$4 = /*#__PURE__*/ template(`<div class=cost-table><table class=cost-schedules-table><thead><tr><th>Provider</th><th>Account ID</th><th>Granularity</th><th>Next check</th><th>Actions</th></tr></thead><tbody>`);
		_tmpl$5 = /*#__PURE__*/ template(`<section class=cost-recovery><h3>Setup needs attention`);
		_tmpl$6 = /*#__PURE__*/ template(`<main class=cost-page><header class=cost-header><div><h2></h2></div><span class=cost-count> `);
		_tmpl$7 = /*#__PURE__*/ template(`<button class="cost-primary cost-alert-action">Sign in to AWS`);
		_tmpl$8 = /*#__PURE__*/ template(`<section class=cost-alert role=alert><p>`);
		_tmpl$9 = /*#__PURE__*/ template(`<h3>`);
		_tmpl$0 = /*#__PURE__*/ template(`<div class=cost-cleanup-status><h4>Cleanup status</h4><ul>`);
		_tmpl$1 = /*#__PURE__*/ template(`<details class=cost-technical-details><summary>Technical details</summary><dl>`);
		_tmpl$10 = /*#__PURE__*/ template(`<li>`);
		_tmpl$11 = /*#__PURE__*/ template(`<dt>`);
		_tmpl$12 = /*#__PURE__*/ template(`<dd><code>`);
		_tmpl$13 = /*#__PURE__*/ template(`<code>`);
		_tmpl$14 = /*#__PURE__*/ template(`<section class=cost-empty><h3>No cost schedules yet</h3><br><p>Set up an AWS or Azure cost export to verify access and run a daily unattended download.`);
		_tmpl$15 = /*#__PURE__*/ template(`<tr class=cost-row><td><div class=cost-provider-cell><button class=cost-history-toggle><span aria-hidden=true></span></button><span class=cost-provider-mark></span> </div></td><td><small></small></td><td></td><td><small> · Local time</small></td><td><button>`);
		_tmpl$16 = /*#__PURE__*/ template(`<tr class=cost-history-row><td colspan=5><div class=cost-history><p>Checks download the latest available export. <!> may not have delivered new billing data yet.</p><dl><dt>Last checked</dt><dd></dd><dt>Last successful download</dt><dd></dd><dt>Last scheduled download</dt><dd></dd><dt>Latest download error</dt><dd></dd></dl><p></p><div class=cost-actions><button>Download now</button><button>Disable`);
		_tmpl$17 = /*#__PURE__*/ template(`<a class=cost-export-link target=_blank rel="noopener noreferrer"> <span aria-hidden=true>↗`);
		_tmpl$18 = /*#__PURE__*/ template(`<div><span> (<!>)</span><button>Repair setup`);
		_tmpl$19 = /*#__PURE__*/ template(`<dialog class=cost-schedule-modal aria-labelledby=cost-schedule-title><h3 id=cost-schedule-title>Customize schedule</h3><dl><dt>Provider</dt><dd></dd><dt>Account</dt><dd></dd><dt>Export</dt><dd></dd><dt>Granularity</dt><dd></dd><dt>Next check</dt><dd></dd></dl><label>Daily local time<input type=time required autofocus></label><p class=cost-schedule-note>Time zone: <!>. Missed-run catch-up: <!>.</p><div class=cost-buttons><button>Disable</button><button>Cancel</button><button class=cost-primary>Save`);
		_tmpl$20 = /*#__PURE__*/ template(`<span class=cost-copy-control><button class=cost-copy-arn></button><span class=cost-copy-tooltip role=status>`);
		_tmpl$21 = /*#__PURE__*/ template(`<h3>Review setup`);
		_tmpl$22 = /*#__PURE__*/ template(`<p class="cost-review-intro cost-review-azure">This setup will configure your machine to download Azure FOCUS cost exports automatically.`);
		_tmpl$23 = /*#__PURE__*/ template(`<h4 class=cost-review-heading>`);
		_tmpl$24 = /*#__PURE__*/ template(`<dl class="cost-review-facts cost-review-azure"><div><dt>Subscription</dt><dd></dd></div><div><dt>Setup identity</dt><dd>Signed-in Azure identity</dd></div><div><dt>Export</dt><dd></dd></div><div><dt>Storage account</dt><dd></dd></div><div><dt>Container</dt><dd></dd></div><div><dt>Daily download check</dt><dd>, local time`);
		_tmpl$25 = /*#__PURE__*/ template(`<h4 class=cost-review-heading>What this will do`);
		_tmpl$26 = /*#__PURE__*/ template(`<div><dt>Setup requirements</dt><dd>`);
		_tmpl$27 = /*#__PURE__*/ template(`<div><dt>Renew automatic access</dt><dd>The existing export will be preserved.<!> The replacement certificate will be verified before its binding is saved.`);
		_tmpl$28 = /*#__PURE__*/ template(`<dl class=cost-review-details><div><dt>Export setup</dt><dd></dd></div><div><dt>Automatic download access</dt><dd> </dd></div><div><dt>Permissions</dt><dd>`);
		_tmpl$29 = /*#__PURE__*/ template(`<div class=cost-buttons><button>Back</button><button class=cost-primary>Confirm`);
		_tmpl$30 = /*#__PURE__*/ template(`<p>Choose a FOCUS export before review.`);
		_tmpl$31 = /*#__PURE__*/ template(`<p class="cost-review-stack cost-review-azure">`);
		_tmpl$32 = /*#__PURE__*/ template(`<button class=cost-template aria-label="Open Azure ARM template preview in the text editor"> ↗`);
		_tmpl$33 = /*#__PURE__*/ template(`<a target=_blank rel=noreferrer>`);
		_tmpl$34 = /*#__PURE__*/ template(`<p role=status>`);
		_tmpl$35 = /*#__PURE__*/ template(`<div class=cost-provider-choice role=radiogroup aria-label="Cloud provider"><label><input type=radio name=cost-provider>AWS</label><label><input type=radio name=cost-provider>Azure`);
		_tmpl$36 = /*#__PURE__*/ template(`<button class=cost-identity-login>Cancel sign in`);
		_tmpl$37 = /*#__PURE__*/ template(`<div class=cost-identity-row><label><select>`);
		_tmpl$38 = /*#__PURE__*/ template(`<div class=cost-buttons><button>Cancel</button><button class=cost-primary>Continue`);
		_tmpl$39 = /*#__PURE__*/ template(`<h3>Choose export`);
		_tmpl$40 = /*#__PURE__*/ template(`<label><input type=radio name=azure-export>Create a new FOCUS export`);
		_tmpl$41 = /*#__PURE__*/ template(`<fieldset><legend>FOCUS export`);
		_tmpl$42 = /*#__PURE__*/ template(`<details class=cost-unsupported-exports><summary>Unsupported exports</summary><ul>`);
		_tmpl$43 = /*#__PURE__*/ template(`<label>Daily check time<input type=time>`);
		_tmpl$44 = /*#__PURE__*/ template(`<div class=cost-buttons><button>Back</button><button class=cost-primary>Continue`);
		_tmpl$45 = /*#__PURE__*/ template(`<label><input type=radio name=export value=new>Create a new FOCUS 1.2 export`);
		_tmpl$46 = /*#__PURE__*/ template(`<fieldset><legend>Discovered FOCUS exports`);
		_tmpl$47 = /*#__PURE__*/ template(`<p>A new FOCUS 1.2 export is created with daily granularity.`);
		_tmpl$48 = /*#__PURE__*/ template(`<div class=cost-export-grid><label>Export name<input></label><label>S3 storage region<input>`);
		_tmpl$49 = /*#__PURE__*/ template(`<section class=cost-setup><fieldset class=cost-setup-controls><nav aria-label="Setup progress">`);
		_tmpl$50 = /*#__PURE__*/ template(`<span>`);
		_tmpl$51 = /*#__PURE__*/ template(`<option>`);
		_tmpl$52 = /*#__PURE__*/ template(`<p>`);
		_tmpl$53 = /*#__PURE__*/ template(`<a target=_blank rel=noreferrer>Open AWS sign-in`);
		_tmpl$54 = /*#__PURE__*/ template(`<p>No FOCUS export was found for this subscription.`);
		_tmpl$55 = /*#__PURE__*/ template(`<label><input type=radio name=azure-export><span class=cost-option-text><span>/`);
		_tmpl$56 = /*#__PURE__*/ template(`<li><strong></strong><span>`);
		_tmpl$57 = /*#__PURE__*/ template(`<label><input type=radio name=export> · <!> · s3://<!>/`);
		_tmpl$58 = /*#__PURE__*/ template(`<div class=cost-owner-suggestions aria-label="Suggested AWS accounts">`);
		_tmpl$59 = /*#__PURE__*/ template(`<fieldset class=cost-destination-owner><legend>Destination bucket owner</legend><p id=cost-destination-owner-guidance>AWS did not report which account owns this S3 bucket. Enter that account, which may differ from the account that owns the export. The accounts below are suggestions, not proof of bucket ownership.</p><label>Bucket owner AWS account ID<input type=text inputmode=numeric autocomplete=off maxlength=12 pattern=[0-9]\{12} required aria-describedby=cost-destination-owner-guidance>`);
		_tmpl$60 = /*#__PURE__*/ template(`<button type=button><span></span><small>`);
		_tmpl$61 = /*#__PURE__*/ template(`<fieldset><legend>Export encryption`);
		_tmpl$62 = /*#__PURE__*/ template(`<p> Choose the encryption used by this export. Ask the bucket owner if you are unsure.`);
		_tmpl$63 = /*#__PURE__*/ template(`<label><input type=radio name=encryption>Uses AWS KMS`);
		_tmpl$64 = /*#__PURE__*/ template(`<label><input type=radio name=encryption>Does not use AWS KMS`);
		_tmpl$65 = /*#__PURE__*/ template(`<label class=cost-kms-field>KMS key ARN<input type=text required aria-describedby=cost-kms-guidance>`);
		_tmpl$66 = /*#__PURE__*/ template(`<p id=cost-kms-guidance>Enter an exact key ARN in <!> and the export's AWS partition. Aliases and wildcards are not accepted. The key may belong to another account.`);
		_tmpl$67 = /*#__PURE__*/ template(`<p class=cost-review-intro>`);
		_tmpl$68 = /*#__PURE__*/ template(`<p class=cost-review-stack><button class=cost-template aria-label="Open exact CloudFormation YAML in the computer's default viewer"> ↗`);
		_tmpl$69 = /*#__PURE__*/ template(`<dl class=cost-review-facts><div><dt>Setup profile</dt><dd></dd></div><div><dt>Account</dt><dd></dd></div><div><dt>Export</dt><dd></dd></div><div><dt>Region</dt><dd></dd></div><div><dt>Granularity</dt><dd></dd></div><div><dt>Daily check</dt><dd>:`);
		_tmpl$70 = /*#__PURE__*/ template(`<div><dt>Renew automatic access</dt><dd>`);
		_tmpl$71 = /*#__PURE__*/ template(`<dl class=cost-review-details><div><dt>Automatic download access</dt><dd>Dedicated OpsCanvas IAM Roles Anywhere machine identity</dd></div><div><dt>Export encryption</dt><dd></dd></div><div><dt>Stack permissions</dt><dd><ul class=cost-permissions>`);
		_tmpl$72 = /*#__PURE__*/ template(`<div class=cost-buttons><button>Back</button><button class=cost-primary>`);
		delegateEvents(["click", "input"]);
	})))();
}
export { AccountPicker as a, init_chat_workspace_offer as c, useAccount as d, init_cost_amount as i, AccountProvider as l, init_cost_page$1 as n, LogInAction as o, formatAttributedCostAmount as r, init_account_picker$1 as s, CostPage as t, init_account_context as u };
