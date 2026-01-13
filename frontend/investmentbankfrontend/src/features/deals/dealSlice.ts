import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Deal, CreateDealRequest, UpdateDealRequest, AddNoteRequest } from "./dealTypes";
import { 
  fetchDealsAPI, 
  createDealAPI, 
  getDealByIdAPI,
  updateDealAPI,
  updateDealValueAPI,
  updateDealStageAPI,
  addNoteToDealAPI,
  deleteDealAPI
} from "./dealAPI";

interface DealState {
  deals: Deal[];
  selectedDeal: Deal | null;
  loading: boolean;
  error: string | null;
}

const initialState: DealState = {
  deals: [],
  selectedDeal: null,
  loading: false,
  error: null,
};

export const fetchDeals = createAsyncThunk(
  "deals/fetchAll",
  async (_, thunkAPI) => {
    try {
      return await fetchDealsAPI();
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to load deals"
      );
    }
  }
);

export const createDeal = createAsyncThunk(
  "deals/create",
  async (request: CreateDealRequest, thunkAPI) => {
    try {
      return await createDealAPI(request);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create deal"
      );
    }
  }
);

export const fetchDealById = createAsyncThunk(
  "deals/fetchById",
  async (id: string, thunkAPI) => {
    try {
      return await getDealByIdAPI(id);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Deal not found"
      );
    }
  }
);

export const updateDealStage = createAsyncThunk(
  "deals/updateStage",
  async (
    { dealId, stage }: { dealId: string; stage: string },
    thunkAPI
  ) => {
    try {
      return await updateDealStageAPI(dealId, stage);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to update stage"
      );
    }
  }
);

export const updateDeal = createAsyncThunk(
  "deals/update",
  async (
    { dealId, request }: { dealId: string; request: UpdateDealRequest },
    thunkAPI
  ) => {
    try {
      return await updateDealAPI(dealId, request);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to update deal"
      );
    }
  }
);

export const updateDealValue = createAsyncThunk(
  "deals/updateValue",
  async (
    { dealId, value }: { dealId: string; value: number },
    thunkAPI
  ) => {
    try {
      return await updateDealValueAPI(dealId, value);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to update deal value"
      );
    }
  }
);

export const addNoteToDeal = createAsyncThunk(
  "deals/addNote",
  async (
    { dealId, request }: { dealId: string; request: AddNoteRequest },
    thunkAPI
  ) => {
    try {
      return await addNoteToDealAPI(dealId, request);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to add note"
      );
    }
  }
);

export const deleteDeal = createAsyncThunk(
  "deals/delete",
  async (dealId: string, thunkAPI) => {
    try {
      await deleteDealAPI(dealId);
      return dealId;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to delete deal"
      );
    }
  }
);


const dealSlice = createSlice({
  name: "deals",
  initialState,
  reducers: {},
 extraReducers: (builder) => {
  builder
    // ================= FETCH DEALS =================
    .addCase(fetchDeals.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchDeals.fulfilled, (state, action) => {
      state.loading = false;
      state.deals = action.payload;
    })
    .addCase(fetchDeals.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    })

    // ================= CREATE DEAL =================
    .addCase(createDeal.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(createDeal.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      // Add the new deal to the list
      state.deals.push(action.payload);
    })
    .addCase(createDeal.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload || "Failed to create deal";
    })

    // ================= FETCH DEAL BY ID =================
    .addCase(fetchDealById.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchDealById.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedDeal = action.payload;
    })
    .addCase(fetchDealById.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    })

    // ================= UPDATE STAGE =================
    .addCase(updateDealStage.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(updateDealStage.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.deals.findIndex(
        (d) => d.id === action.payload.id
      );
      if (index !== -1) {
        state.deals[index] = action.payload;
      }
      if (state.selectedDeal?.id === action.payload.id) {
        state.selectedDeal = action.payload;
      }
    })
    .addCase(updateDealStage.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    })

    // ================= UPDATE DEAL =================
    .addCase(updateDeal.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(updateDeal.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.deals.findIndex(
        (d) => d.id === action.payload.id
      );
      if (index !== -1) {
        state.deals[index] = action.payload;
      }
      if (state.selectedDeal?.id === action.payload.id) {
        state.selectedDeal = action.payload;
      }
    })
    .addCase(updateDeal.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    })

    // ================= UPDATE DEAL VALUE =================
    .addCase(updateDealValue.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(updateDealValue.fulfilled, (state, action) => {
      state.loading = false;

      const index = state.deals.findIndex(
        (d) => d.id === action.payload.id
      );
      if (index !== -1) {
        state.deals[index] = action.payload;
      }

      if (state.selectedDeal?.id === action.payload.id) {
        state.selectedDeal = action.payload;
      }
    })
    .addCase(updateDealValue.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    })

    // ================= ADD NOTE =================
    .addCase(addNoteToDeal.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(addNoteToDeal.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.deals.findIndex(
        (d) => d.id === action.payload.id
      );
      if (index !== -1) {
        state.deals[index] = action.payload;
      }
      if (state.selectedDeal?.id === action.payload.id) {
        state.selectedDeal = action.payload;
      }
    })
    .addCase(addNoteToDeal.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    })

    // ================= DELETE DEAL =================
    .addCase(deleteDeal.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(deleteDeal.fulfilled, (state, action) => {
      state.loading = false;
      state.deals = state.deals.filter(
        (d) => d.id !== action.payload
      );

      if (state.selectedDeal?.id === action.payload) {
        state.selectedDeal = null;
      }
    })
    .addCase(deleteDeal.rejected, (state, action: any) => {
      state.loading = false;
      state.error = action.payload;
    });
}
})
export default dealSlice.reducer;
