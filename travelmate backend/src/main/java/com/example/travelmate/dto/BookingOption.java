package com.example.travelmate.dto;

public class BookingOption {
    private String type;       // "HOTEL", "FLIGHT", or "BUS"
    private String title;      // e.g., "Taj Exotica Goa" or "IndiGo Flight 6E-123"
    private String price;      // e.g., "₹8,000"
    private String imageUrl;   // Thumbnail for the UI card
    private String bookingUrl; // The deep link to Agoda/MakeMyTrip

    // Standard Constructors, Getters, and Setters
    public BookingOption(String type, String title, String price, String imageUrl, String bookingUrl) {
        this.type = type;
        this.title = title;
        this.price = price;
        this.imageUrl = imageUrl;
        this.bookingUrl = bookingUrl;
    }

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getPrice() {
		return price;
	}

	public void setPrice(String price) {
		this.price = price;
	}

	public String getImageUrl() {
		return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}

	public String getBookingUrl() {
		return bookingUrl;
	}

	public void setBookingUrl(String bookingUrl) {
		this.bookingUrl = bookingUrl;
	}
    
    
    
    // (Generate your getters and setters here)
}