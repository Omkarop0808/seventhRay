package com.seventhray.contracts.repository;

import com.seventhray.contracts.entity.Contract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.UUID;

public interface ContractRepository extends JpaRepository<Contract, UUID> {

    @Query("SELECT c FROM Contract c WHERE " +
           "(:status IS NULL OR c.status = :status) AND " +
           "(:search IS NULL OR LOWER(c.title) LIKE :search OR LOWER(c.ownerName) LIKE :search)")
    Page<Contract> findContractsWithFilters(
            @Param("status") String status, 
            @Param("search") String search, 
            Pageable pageable);
}
