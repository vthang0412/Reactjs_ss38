import { configureStore } from "@reduxjs/toolkit";
import book from "./slice/Book"
const store = configureStore({
    reducer:{
        book
    }
})
export default store