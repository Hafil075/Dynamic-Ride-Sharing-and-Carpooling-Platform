package com.rideshare.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "USER_ID")
    private Long id;

    @Column(name = "FIRST_NAME")
    private String firstName;

    @Column(name = "LAST_NAME")
    private String lastName;

    @Column(name = "EMAIL", nullable = false, unique = true)
    private String email;

    @Column(name = "PASSWORD", nullable = false)
    private String password; // Will be set after approval

    @Column(name = "CONTACT_NUMBER")
    private String contactNumber;

    @Builder.Default
    @Column(name = "IS_ACTIVE")
    private boolean isActive = false;

    @Builder.Default
    @Column(name = "IS_APPROVED")
    private boolean isApproved = false;

    @Builder.Default
    @Column(name = "IS_FIRST_LOGIN")
    private boolean isFirstLogin = true;

    @Builder.Default
    @Column(name = "IS_BLOCKED")
    private Boolean isBlocked = false;

    @Builder.Default
    @Column(name = "IS_REJECTED")
    private Boolean isRejected = false;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "USERS_ROLES", joinColumns = @JoinColumn(name = "USER_ID"), inverseJoinColumns = @JoinColumn(name = "ROLE_ID"))
    @Builder.Default
    private Set<Role> roles = new HashSet<>();

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Address address;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private EducationDetails educationDetails;

    // Use Set/List if multiple documents allowed. Requirement says "Submit AADHAAR
    // or PAN".
    // Usually one user might have multiple docs. Let's use OneToMany for
    // flexibility, though wizard sends one.
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<Document> documents;

    // Legacy fields - kept or removed?
    // Implementation plan said "Remove flat Address/KYC fields".
    // I am removing: name, city, state, addressLine1, addressLine2, aadhaarNumber,
    // panNumber, profileCompletionStatus.
    // Keeping DriverProfile relation as it might be used elsewhere, but ideally
    // should be refactored too.
    // For now, I'll comment it out to avoid compilation errors if DriverProfile
    // depends on old User fields.
    // Actually, `DriverProfile` exists in codebase. I should check if it needs to
    // be updated.

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
    private DriverProfile driverProfile;

    @CreationTimestamp
    @Column(name = "CREATED_AT", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "CREATED_BY", updatable = false)
    private Long createdBy; // ID of admin who created/approved? Or user?

    @UpdateTimestamp
    @Column(name = "LAST_MODIFIED_AT")
    private LocalDateTime lastModifiedAt;

    // Helper to add role
    public void addRole(Role role) {
        this.roles.add(role);
    }
}
