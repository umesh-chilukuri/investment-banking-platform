package com.investmentbanking.backend.deal;

import com.investmentbanking.backend.common.response.ApiResponse;
import com.investmentbanking.backend.deal.dto.*;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/deals")
public class DealController {

        private final DealService dealService;

        public DealController(DealService dealService) {
                this.dealService = dealService;
        }

        @GetMapping
        public ResponseEntity<ApiResponse<List<DealResponse>>> getAllDeals() {

                List<DealResponse> deals = dealService.getAllDeals();

                return ResponseEntity.ok(
                                ApiResponse.success("Deals fetched successfully", deals));
        }

        @PostMapping
        public ResponseEntity<ApiResponse<DealResponse>> createDeal(
                        @Valid @RequestBody CreateDealRequest request,
                        @AuthenticationPrincipal(expression = "username") String username) {
                return ResponseEntity.ok(
                                ApiResponse.success(
                                                "Deal created successfully",
                                                dealService.createDeal(request, username)));
        }

        @GetMapping("/{id}")
        public ResponseEntity<ApiResponse<DealResponse>> getDealById(
                        @PathVariable String id) {
                DealResponse response = dealService.getDealById(id);

                return ResponseEntity.ok(
                                ApiResponse.success("Deal fetched successfully", response));
        }

        @PutMapping("/{id}")
        public ResponseEntity<ApiResponse<DealResponse>> updateDeal(
                        @PathVariable String id,
                        @Valid @RequestBody UpdateDealRequest request) {
                return ResponseEntity.ok(
                                ApiResponse.success(
                                                "Deal updated successfully",
                                                dealService.updateDeal(id, request)));
        }

        @PatchMapping("/{id}/stage")
        public ResponseEntity<ApiResponse<DealResponse>> updateStage(
                        @PathVariable String id,
                        @Valid @RequestBody UpdateStageRequest request) {
            System.out.println("PATCH HIT");
                return ResponseEntity.ok(
                                ApiResponse.success(
                                                "Stage updated",
                                                dealService.updateStage(id, request)));
        }

        @PostMapping("/{id}/notes")
        public ResponseEntity<ApiResponse<DealResponse>> addNote(
                        @PathVariable String id,
                        @AuthenticationPrincipal(expression = "username") String username,
                        @Valid @RequestBody AddNoteRequest request) {
                return ResponseEntity.ok(
                                ApiResponse.success(
                                                "Note added",
                                                dealService.addNote(id, username, request)));
        }

        @PatchMapping("/{id}/value")
        @PreAuthorize("hasRole('ADMIN')")
        public ResponseEntity<ApiResponse<DealResponse>> updateValue(
                        @PathVariable String id,
                        @RequestParam Long value) {
                return ResponseEntity.ok(
                                ApiResponse.success(
                                                "Deal value updated",
                                                dealService.updateDealValue(id, value)));
        }

        @DeleteMapping("/{id}")
        @PreAuthorize("hasRole('ADMIN')")
        public ResponseEntity<ApiResponse<?>> deleteDeal(
                        @PathVariable String id) {
                dealService.deleteDeal(id);
                return ResponseEntity.ok(
                                ApiResponse.success("Deal deleted", null));
        }
}
