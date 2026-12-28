/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/// <reference types="jquery" />

/**
 * Shared declarations for the type check: the module-definition wrapper, the
 * global `Common` object and the editor globals on `Window`. Nothing here
 * ships at runtime.
 *
 * Declarations that mirror actual web-apps source live in their own files,
 * one per source module:
 *   common/locale.d.ts                          <- apps/common/locale.js
 *   common/main/lib/core/application.d.ts       <- core/application.js (controller base class)
 *   common/main/lib/core/NotificationCenter.d.ts
 *   common/main/lib/component/BaseView.d.ts     <- component/BaseView.js (UIViewBase, Keys)
 *   common/main/lib/component/Button.d.ts       <- component/Button.js
 *   common/main/lib/component/SynchronizeTip.d.ts
 *   common/main/lib/util/utils.d.ts             <- util/utils.js (Common.Utils, isRTL)
 *   common/main/lib/util/LocalStorage.d.ts      <- util/LocalStorage.js
 *   common/main/lib/util/Shortcuts.d.ts         <- util/Shortcuts.js
 * Extend those files, not this one, as more modules join the check.
 */

/** Module-definition wrapper the runtime files are wrapped in. */
declare function define(deps: string[], factory: (...args: any[]) => any): void;

/**
 * Keyboard event as delivered to shortcut handlers: the native keydown
 * event, with the target narrowed to the element the handlers work with.
 */
interface ZenModeKeyboardEvent extends KeyboardEvent {
    target: HTMLElement;
}

/**
 * The global `Common` object, composed of the surfaces declared in the
 * per-source files listed above. `Controllers` is open — controllers are
 * typed through their module contracts and listed here as those contracts
 * get written.
 */
interface CommonGlobal {
    Controllers: Record<string, any> & {
        ZenMode?: typeof import("common/main/lib/controller/ZenMode").ZenMode;
    };
    UI: {
        BaseView: UIBaseViewStatic;
        Button: new (options?: UIButtonOptions) => UIButton;
        SynchronizeTip: new (options?: UISynchronizeTipOptions) => UISynchronizeTip;
        ZenModeOverlay: typeof import("common/main/lib/component/ZenModeOverlay").ZenModeOverlay;
        /** Defined in util/utils.js, kept here with the rest of Common.UI. */
        Keys: UIKeys;
        /** Defined in util/utils.js, kept here with the rest of Common.UI. */
        isRTL(): boolean;
    };
    Locale: CommonLocale;
    localStorage: CommonLocalStorage;
    NotificationCenter: CommonNotificationCenter;
    Utils: CommonUtils;
    util: {
        Shortcuts: CommonUtilShortcuts;
    };
}

declare var Common: CommonGlobal;

interface Window {
    /** Editor namespaces (document/presentation/spreadsheet/pdf/viewer). */
    DE?: any;
    PE?: any;
    SSE?: any;
    PDFE?: any;
    VE?: any;
    /** The global 'Common' object is created by the first loaded module. */
    Common?: CommonGlobal;
    g_asc_plugins?: {
        checkRunnedFrameId(id: string): boolean;
    };
}
