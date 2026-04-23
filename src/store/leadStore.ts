import { create } from "zustand";
import type { Lead } from "../types/lead";
import leadsData from "../mocks/leads.json";

type LeadsState = {
  leads: Lead[];
  addLead: (lead: Lead) => void;
  deleteLead: (id: string) => void;
  updateLead: (lead: Lead) => void;
};

export const useLeadsStore = create<LeadsState>((set) => ({
  leads: leadsData as Lead[],

  addLead: (lead) =>
    set((state) => ({
      leads: [lead, ...state.leads],
    })),

  deleteLead: (id) =>
    set((state) => ({
      leads: state.leads.filter((l) => l.id !== id),
    })),

  updateLead: (lead) =>
    set((state) => ({
      leads: state.leads.map((l) => (l.id === lead.id ? lead : l)),
    })),
}));
