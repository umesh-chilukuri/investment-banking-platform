package com.investmentbanking.backend.deal;

import com.investmentbanking.backend.deal.model.Deal;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface DealRepository extends MongoRepository<Deal, String> {
}
