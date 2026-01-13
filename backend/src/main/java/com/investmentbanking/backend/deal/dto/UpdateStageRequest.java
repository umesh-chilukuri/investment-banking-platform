package com.investmentbanking.backend.deal.dto;

import jakarta.validation.constraints.NotBlank;

public class UpdateStageRequest {

    @NotBlank(message = "Stage is required")
    private String stage;

    public UpdateStageRequest() {}

    public String getStage() {
        return stage;
    }

    public void setStage(@NotBlank(message = "Stage is required") String stage) {
        this.stage = stage;
    }
}
