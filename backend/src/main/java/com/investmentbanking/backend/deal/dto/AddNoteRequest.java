package com.investmentbanking.backend.deal.dto;

import jakarta.validation.constraints.NotBlank;

public class AddNoteRequest {

    @NotBlank(message = "Note cannot be empty")
    private String note;

    public AddNoteRequest() {}

    public String getNote() {
        return note;
    }
    public void setNote(String note) {
        this.note = note;
    }
}
