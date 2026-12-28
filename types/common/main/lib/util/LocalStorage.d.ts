/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Persistent key-value storage for user preferences (Common.localStorage),
 * wrapping window.localStorage.
 *
 * Mirrors apps/common/main/lib/util/LocalStorage.js.
 */
interface CommonLocalStorage {
    /** Reads a stored flag, returning defaultValue when the key is unset. */
    getBool(key: string, defaultValue?: boolean): boolean;
    /** Stores a value under the given key. */
    setItem(key: string, value: any): void;
}
