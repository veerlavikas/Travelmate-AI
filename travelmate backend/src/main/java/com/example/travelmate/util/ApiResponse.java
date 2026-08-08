package com.example.travelmate.util;

public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;

    // 1. No-argument constructor
    public ApiResponse() {
    }

    // 2. All-arguments constructor (This fixes your exact error)
    public ApiResponse(boolean success, String message, T data) {
        this.success = success;
        this.message = message;
        this.data = data;
    }

    // 3. Two-arguments constructor (For when there is no data payload, like deletions)
    public ApiResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
        this.data = null;
    }

    // --- Getters and Setters ---

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }
}