import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import employeeReducer from "./employeeSlice";
import projectReducer from "./projectSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        employee: employeeReducer,
        project: projectReducer
    }
});