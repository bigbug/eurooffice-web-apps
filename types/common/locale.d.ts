/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Localization access (Common.Locale): serves the translated strings of the
 * current UI language.
 *
 * Mirrors apps/common/locale.js.
 */

/** Scope for CommonLocale.get: the module a translation key is looked up in. */
interface CommonLocaleScope {
    /** Dotted name of the module the key belongs to (e.g. 'Common.Translation'). */
    name: string;
    /** Fallback text returned when no translation is found for the key. */
    default?: string;
}

interface CommonLocale {
    /**
     * Returns the localized string for the given key.
     * @param prop - translation key
     * @param scope - module scope the key is looked up in, with an optional fallback text
     */
    get(prop: string, scope?: CommonLocaleScope): string;
}
