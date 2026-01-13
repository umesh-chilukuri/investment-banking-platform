package com.investmentbanking.backend.deal.model;

import java.time.Instant;

public class DealNote {

    private String userId;
    private String note;
    private Instant timestamp;

    public DealNote() {}

    public DealNote(String userId, String note) {
        this.userId = userId;
        this.note = note;
        this.timestamp = Instant.now();
    }

    public String getUserId() {
        return userId;
    }

    public String getNote() {
        return note;
    }

    public Instant getTimestamp() {
        return timestamp;
    }
}
