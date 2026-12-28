/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Base class of the Common controllers (Backbone.Controller): gives each
 * controller access to the application and to its views, models and
 * collections by name, and lets it fire cross-controller events through the
 * application's event bus.
 *
 * Mirrors apps/common/main/lib/core/application.js.
 */
interface BackboneControllerBase {
    /** The application instance this controller belongs to. */
    getApplication(): any;
    /** Returns the named view instance. */
    getView(name: string): any;
    /** Returns the named view class. */
    getViewConstructor(name: string): any;
    /** Creates an instance of the named view. */
    createView(name: string, options?: any): any;
    /** Returns the named model instance. */
    getModel(name: string): any;
    /** Returns the named model class. */
    getModelConstructor(name: string): any;
    /** Creates an instance of the named model; options is accepted but not forwarded. */
    createModel(name: string, options?: any): any;
    /** Returns the named collection instance. */
    getCollection(name: string): any;
    /** Returns the named collection class. */
    getCollectionConstructor(name: string): any;
    /** Creates an instance of the named collection. */
    createCollection(name: string): any;
    /** Fire a cross-controller event through the application's event bus. */
    fireEvent(selector: string, event: string, args?: any[]): void;
    /** Registers the controller's event listeners on the event bus. */
    addListeners(listeners: any): void;
}
