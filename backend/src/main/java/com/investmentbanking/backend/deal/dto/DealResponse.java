package com.investmentbanking.backend.deal.dto;

import com.investmentbanking.backend.deal.model.DealNote;

import java.util.List;

public class DealResponse {

    private String id;
    private String clientName;
    private String dealType;
    private String sector;
    private String summary;
    private String currentStage;
    private Long dealValue; // ADMIN sees, USER frontend can hide
    private List<DealNote> notes; // Optional, for detailed view

    public DealResponse(
            String id,
            String clientName,
            String dealType,
            String sector,
            String summary,
            String currentStage,
            Long dealValue

    ) {
        this.id = id;
        this.clientName = clientName;
        this.dealType = dealType;
        this.sector = sector;
        this.summary = summary;
        this.currentStage = currentStage;
        this.dealValue = dealValue;
    }

    public DealResponse(
            String id,
            String clientName,
            String dealType,
            String sector,
            String summary,
            String currentStage,
            Long dealValue,
            List<DealNote> notes
    ) {
        this.id = id;
        this.clientName = clientName;
        this.dealType = dealType;
        this.sector = sector;
        this.summary = summary;
        this.currentStage = currentStage;
        this.dealValue = dealValue;
        this.notes = notes;
    }

    // getters only

    public String getId() {
        return id;
    }

    public String getClientName() {
        return clientName;
    }

    public String getDealType() {
        return dealType;
    }

    public String getSector() {
        return sector;
    }

    public String getSummary() {
        return summary;
    }

    public String getCurrentStage() {
        return currentStage;
    }

    public Long getDealValue() {
        return dealValue;
    }

    public List<DealNote> getNotes() {
        return notes;
    }

}
