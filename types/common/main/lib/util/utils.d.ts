/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Shared helpers: Common.Utils (platform detection, string formatting, the
 * runtime settings store, screen-reader support) and Common.UI.isRTL, which
 * is also defined in the same source file.
 *
 * Mirrors apps/common/main/lib/util/utils.js.
 */
interface CommonUtils {
    /** Whether the client is running on macOS. */
    isMac: boolean;
    String: {
        /**
         * Formats a shortcut string for display, replacing modifier names
         * with the platform-appropriate ones (e.g. Ctrl becomes the Command
         * symbol on macOS).
         */
        platformKey(string: string, template?: any, hookFn?: any): string;
    };
    /** Shared runtime settings store (layout metrics and similar values). */
    InternalSettings: {
        /** Reads a stored setting. */
        get(key: string): any;
        /** Stores a setting. */
        set(key: string, value: any): void;
    };
    /** Screen-reader support; absent when no helper is loaded. */
    ScreenReaderHelper?: {
        /** Speaks the given text through the screen reader. */
        speech(text: string): void;
    };
}
