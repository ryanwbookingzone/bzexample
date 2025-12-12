# Copyright (c) 2025, Stadium Resort and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from datetime import datetime, timedelta


class DigitalWaiver(Document):
    def before_save(self):
        # Auto-set expires_date to 1 year from signed_date if not set
        if self.signed_date and not self.expires_date:
            signed = datetime.strptime(str(self.signed_date), "%Y-%m-%d")
            self.expires_date = (signed + timedelta(days=365)).strftime("%Y-%m-%d")
        
        # Auto-update status based on expiration
        if self.expires_date:
            today = datetime.today().date()
            expires = datetime.strptime(str(self.expires_date), "%Y-%m-%d").date()
            
            if expires < today:
                self.status = "Expired"
            elif self.agreed_to_terms and self.agreed_to_privacy and self.signature_data:
                self.status = "Valid"
            else:
                self.status = "Pending"
    
    def validate(self):
        # Validation: Minor release must have child info
        if self.is_minor_release:
            if not self.child_name or not self.child_date_of_birth:
                frappe.throw("Child's name and date of birth are required for minor releases")
        
        # Validation: Must agree to terms
        if not self.agreed_to_terms:
            frappe.throw("Participant must agree to terms and conditions")
        
        if not self.agreed_to_privacy:
            frappe.throw("Participant must agree to privacy policy")
        
        # Validation: Signature required
        if not self.signature_data:
            frappe.throw("Digital signature is required")


@frappe.whitelist(allow_guest=True)
def submit_waiver(data):
    """
    API endpoint for submitting digital waivers from frontend
    """
    import json
    
    if isinstance(data, str):
        data = json.loads(data)
    
    # Create new Digital Waiver document
    doc = frappe.get_doc({
        "doctype": "Digital Waiver",
        "booking_id": data.get("bookingId"),
        "session_id": data.get("sessionId"),
        "adult_name": data.get("adultName"),
        "date_of_birth": data.get("dateOfBirth"),
        "phone": data.get("phone"),
        "email": data.get("email"),
        "street_address": data.get("address", {}).get("street"),
        "street_address_2": data.get("address", {}).get("street2"),
        "city": data.get("address", {}).get("city"),
        "state": data.get("address", {}).get("state"),
        "zip_code": data.get("address", {}).get("zip"),
        "is_minor_release": 1 if data.get("childName") else 0,
        "child_name": data.get("childName"),
        "child_date_of_birth": data.get("childDob"),
        "ability_level": data.get("abilityLevel"),
        "has_health_insurance": 1 if data.get("hasInsurance") else 0,
        "agreed_to_terms": 1 if data.get("agreedToTerms") else 0,
        "agreed_to_privacy": 1 if data.get("agreedToPrivacy") else 0,
        "signature_data": data.get("signature"),
        "signed_date": data.get("dateSigned"),
        "ip_address": frappe.local.request_ip if frappe.local.request_ip else None,
        "user_agent": frappe.local.request.headers.get("User-Agent") if frappe.local.request else None,
    })
    
    doc.insert(ignore_permissions=True)
    frappe.db.commit()
    
    return {
        "success": True,
        "waiver_id": doc.name,
        "message": "Waiver submitted successfully"
    }


@frappe.whitelist()
def get_waiver_status(booking_id):
    """
    Check if a valid waiver exists for a booking
    """
    waivers = frappe.get_all(
        "Digital Waiver",
        filters={
            "booking_id": booking_id,
            "status": "Valid"
        },
        fields=["name", "adult_name", "signed_date", "expires_date"],
        order_by="signed_date desc",
        limit=1
    )
    
    if waivers:
        return {
            "has_valid_waiver": True,
            "waiver": waivers[0]
        }
    
    return {
        "has_valid_waiver": False,
        "waiver": None
    }


@frappe.whitelist()
def send_waiver_link(email, booking_id, session_id=None):
    """
    Send waiver link to customer email
    """
    # Generate waiver link
    base_url = frappe.utils.get_url()
    waiver_link = f"{base_url}/waiver?booking={booking_id}"
    if session_id:
        waiver_link += f"&session={session_id}"
    
    # Send email
    frappe.sendmail(
        recipients=[email],
        subject="Digital Waiver - Stadium Resort",
        message=f"""
        <h2>Complete Your Digital Waiver</h2>
        <p>Before your visit, please complete our digital waiver by clicking the link below:</p>
        <p><a href="{waiver_link}" style="background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block;">Complete Waiver</a></p>
        <p>This waiver is valid for one year from the date of signing.</p>
        <p>If you have any questions, please contact us.</p>
        <p>Thank you,<br>Stadium Resort Team</p>
        """
    )
    
    return {
        "success": True,
        "message": f"Waiver link sent to {email}"
    }

