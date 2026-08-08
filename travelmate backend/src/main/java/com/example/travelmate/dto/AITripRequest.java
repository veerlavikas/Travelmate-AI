package com.example.travelmate.dto;

import lombok.Data;

@Data public class AITripRequest { private String city; private int days; private double budget;


public String getCity() {
	return city;
}


public void setCity(String city) {
	this.city = city;
}


public int getDays() {
	return days;
}


public void setDays(int days) {
	this.days = days;
}


public double getBudget() {
	return budget;
}


public void setBudget(double budget) {
	this.budget = budget;
} 


}