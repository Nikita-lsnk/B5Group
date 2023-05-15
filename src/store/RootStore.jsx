import { types } from "mobx-state-tree";
import createPersistentStore from "mst-persistent-store";
import { SiteStore } from "./SiteStore";


export const RootStore = types.model({
  SiteStore: types.optional(SiteStore, {})
});

export const [PersistentStoreProvider, usePersistentStore] =
  createPersistentStore(RootStore, {}, {}, { writeDelay: 100, logging: false });