import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// ==== 1. Khai báo type Book ====
export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  category: number;
}

// ==== 2. Kiểu state ====
interface BooksState {
  books: Book[];
  loading: boolean;
}

const initialState: BooksState = {
  books: [],
  loading: true,
};

// ==== 3. Async actions ====
export const getAllBook = createAsyncThunk<Book[]>(
  "books/getAll",
  async () => {
    const res = await axios.get<Book[]>("http://localhost:8080/books");
    return res.data;
  }
);

export const addBook = createAsyncThunk<Book, Book>(
  "books/add",
  async (newBook) => {
    const res = await axios.post<Book>("http://localhost:8080/books", newBook);
    return res.data;
  }
);

export const deleteBook = createAsyncThunk<string, string>(
  "books/delete",
  async (id) => {
    await axios.delete(`http://localhost:8080/books/${id}`);
    return id;
  }
);

export const editBook = createAsyncThunk<Book, Book>(
  "books/edit",
  async (newBook) => {
    const res = await axios.put<Book>(
      `http://localhost:8080/books/${newBook.id}`,
      newBook
    );
    return res.data;
  }
);

// ==== 4. Slice ====
const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload; // Book[]
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books.push(action.payload); // Book
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books = state.books.filter((item) => item.id !== action.payload); // string
      })
      .addCase(editBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books = state.books.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ); // Book
      });
  },
});

export default booksSlice.reducer;
