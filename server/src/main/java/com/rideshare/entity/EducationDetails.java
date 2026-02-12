package com.rideshare.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Data
@Entity
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "EDUCATION_DETAILS")
public class EducationDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "EDUCATION_ID")
    private Long educationId;

    @OneToOne
    @JoinColumn(name = "USER_ID", nullable = false)
    @JsonIgnore
    @lombok.ToString.Exclude
    @lombok.EqualsAndHashCode.Exclude
    private User user;

    @Column(name = "TENTH_MARKS")
    private String tenthMarks;

    @Column(name = "TWELFTH_MARKS")
    private String twelfthMarks;

    @Column(name = "UG_MARKS")
    private String ugMarks;
}
