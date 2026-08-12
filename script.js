document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // DOM Elements Selection
    // -------------------------------------------------------------
    const form = document.getElementById("registrationForm");
    const submitBtn = document.getElementById("submitBtn");
    const resetBtn = document.getElementById("resetBtn");
    const registeredCountBadge = document.getElementById("registeredCountBadge");
    
    // Modal Elements
    const recordsModal = document.getElementById("recordsModal");
    const openRecordsBtn = document.getElementById("openRecordsBtn");
    const closeRecordsBtn = document.getElementById("closeRecordsBtn");
    const refreshStudentsBtn = document.getElementById("refreshStudentsBtn");
    const searchStudentsInput = document.getElementById("searchStudentsInput");
    const studentsListContainer = document.getElementById("studentsListContainer");
    const toastContainer = document.getElementById("toastContainer");

    // Form Field Elements
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const contactInput = document.getElementById("contact");
    const courseSelect = document.getElementById("course");
    const addressInput = document.getElementById("address");

    let allStudents = [];

    // -------------------------------------------------------------
    // Initial Load
    // -------------------------------------------------------------
    fetchStudentCount();

    // -------------------------------------------------------------
    // Toast Notification System
    // -------------------------------------------------------------
    function showToast(title, message, type = "success", duration = 4500) {
        const toast = document.createElement("div");
        toast.className = `toast toast-${type}`;
        
        let iconClass = "fa-solid fa-circle-check";
        if (type === "error") iconClass = "fa-solid fa-triangle-exclamation";
        if (type === "warning") iconClass = "fa-solid fa-circle-info";

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="${iconClass}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${escapeHtml(title)}</div>
                <div class="toast-message">${escapeHtml(message)}</div>
            </div>
            <button class="toast-close" aria-label="Close Notification">
                <i class="fa-solid fa-xmark"></i>
            </button>
        `;

        toastContainer.appendChild(toast);

        // Close button handler
        toast.querySelector(".toast-close").addEventListener("click", () => {
            removeToast(toast);
        });

        // Auto remove
        setTimeout(() => {
            removeToast(toast);
        }, duration);
    }

    function removeToast(toast) {
        toast.classList.add("hide");
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 300);
    }

    // -------------------------------------------------------------
    // Validation Helpers
    // -------------------------------------------------------------
    function setFieldError(elementId, errorId, message) {
        const errorElem = document.getElementById(errorId);
        const inputElem = document.getElementById(elementId);
        if (errorElem) {
            errorElem.textContent = message;
            errorElem.classList.add("visible");
        }
        if (inputElem && inputElem.parentElement) {
            inputElem.parentElement.classList.add("is-invalid");
            inputElem.parentElement.classList.remove("is-valid");
        }
    }

    function clearFieldError(elementId, errorId) {
        const errorElem = document.getElementById(errorId);
        const inputElem = document.getElementById(elementId);
        if (errorElem) {
            errorElem.textContent = "";
            errorElem.classList.remove("visible");
        }
        if (inputElem && inputElem.parentElement) {
            inputElem.parentElement.classList.remove("is-invalid");
            inputElem.parentElement.classList.add("is-valid");
        }
    }

    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).trim().toLowerCase());
    }

    function validatePhone(phone) {
        const clean = phone.replace(/[\s\-\(\)\+]/g, "");
        return clean.length >= 10 && /^\d+$/.test(clean);
    }

    // Real-time input validation listeners
    nameInput.addEventListener("input", () => {
        if (nameInput.value.trim().length >= 2) {
            clearFieldError("name", "nameError");
        }
    });

    emailInput.addEventListener("input", () => {
        if (validateEmail(emailInput.value)) {
            clearFieldError("email", "emailError");
        }
    });

    contactInput.addEventListener("input", () => {
        if (validatePhone(contactInput.value)) {
            clearFieldError("contact", "contactError");
        }
    });

    courseSelect.addEventListener("change", () => {
        if (courseSelect.value) {
            clearFieldError("course", "courseError");
        }
    });

    addressInput.addEventListener("input", () => {
        if (addressInput.value.trim().length >= 5) {
            clearFieldError("address", "addressError");
        }
    });

    document.querySelectorAll('input[name="gender"]').forEach((radio) => {
        radio.addEventListener("change", () => {
            const errorElem = document.getElementById("genderError");
            if (errorElem) {
                errorElem.classList.remove("visible");
            }
        });
    });

    function validateEntireForm() {
        let isValid = true;

        // Name
        const nameVal = nameInput.value.trim();
        if (!nameVal) {
            setFieldError("name", "nameError", "Please enter your full name.");
            isValid = false;
        } else if (nameVal.length < 2) {
            setFieldError("name", "nameError", "Name must be at least 2 characters.");
            isValid = false;
        } else {
            clearFieldError("name", "nameError");
        }

        // Email
        const emailVal = emailInput.value.trim();
        if (!emailVal) {
            setFieldError("email", "emailError", "Please enter your email address.");
            isValid = false;
        } else if (!validateEmail(emailVal)) {
            setFieldError("email", "emailError", "Please enter a valid email address.");
            isValid = false;
        } else {
            clearFieldError("email", "emailError");
        }

        // Contact
        const contactVal = contactInput.value.trim();
        if (!contactVal) {
            setFieldError("contact", "contactError", "Please enter your phone number.");
            isValid = false;
        } else if (!validatePhone(contactVal)) {
            setFieldError("contact", "contactError", "Enter a valid 10-digit phone number.");
            isValid = false;
        } else {
            clearFieldError("contact", "contactError");
        }

        // Course
        if (!courseSelect.value) {
            setFieldError("course", "courseError", "Please select a course specialization.");
            isValid = false;
        } else {
            clearFieldError("course", "courseError");
        }

        // Gender
        const genderChecked = document.querySelector('input[name="gender"]:checked');
        const genderError = document.getElementById("genderError");
        if (!genderChecked) {
            genderError.textContent = "Please select a gender option.";
            genderError.classList.add("visible");
            isValid = false;
        } else {
            genderError.classList.remove("visible");
        }

        // Address
        const addressVal = addressInput.value.trim();
        if (!addressVal) {
            setFieldError("address", "addressError", "Please enter your residential address.");
            isValid = false;
        } else if (addressVal.length < 5) {
            setFieldError("address", "addressError", "Address must be at least 5 characters.");
            isValid = false;
        } else {
            clearFieldError("address", "addressError");
        }

        return isValid;
    }

    // -------------------------------------------------------------
    // Form Submission (Asynchronous Fetch to /api/register)
    // -------------------------------------------------------------
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validateEntireForm()) {
            showToast("Validation Error", "Please correct the highlighted errors in the form.", "error");
            return;
        }

        const formData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            contact: contactInput.value.trim(),
            course: courseSelect.value,
            gender: document.querySelector('input[name="gender"]:checked').value,
            address: addressInput.value.trim(),
        };

        // Loading State
        submitBtn.disabled = true;
        submitBtn.classList.add("loading");

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                showToast("Registration Successful! 🎉", `Candidate ${formData.name} has been enrolled in ${formData.course}.`, "success", 5000);
                
                // Reset form inputs & state
                form.reset();
                document.querySelectorAll(".input-wrapper").forEach((el) => {
                    el.classList.remove("is-valid", "is-invalid");
                });

                // Update live count badge
                fetchStudentCount();

                // If modal is currently open, refresh records
                if (recordsModal.classList.contains("active")) {
                    loadStudentsList();
                }
            } else {
                showToast("Registration Failed", data.message || "Unable to save student data.", "error", 6000);
            }
        } catch (error) {
            console.error("Submission Network Error:", error);
            showToast(
                "Network / Database Error",
                "Could not connect to the database. If this is on Vercel, please make sure MONGODB_URI environment variable is configured in your Vercel Project Settings.",
                "error",
                7000
            );
        } finally {
            submitBtn.disabled = false;
            submitBtn.classList.remove("loading");
        }
    });

    // Reset Form Button
    resetBtn.addEventListener("click", () => {
        form.reset();
        document.querySelectorAll(".field-error").forEach((el) => el.classList.remove("visible"));
        document.querySelectorAll(".input-wrapper").forEach((el) => el.classList.remove("is-valid", "is-invalid"));
        showToast("Form Cleared", "All fields have been reset.", "warning", 2500);
    });

    // -------------------------------------------------------------
    // Modal & Student Records Handling
    // -------------------------------------------------------------
    openRecordsBtn.addEventListener("click", () => {
        recordsModal.classList.add("active");
        loadStudentsList();
    });

    closeRecordsBtn.addEventListener("click", () => {
        recordsModal.classList.remove("active");
    });

    recordsModal.addEventListener("click", (e) => {
        if (e.target === recordsModal) {
            recordsModal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && recordsModal.classList.contains("active")) {
            recordsModal.classList.remove("active");
        }
    });

    refreshStudentsBtn.addEventListener("click", () => {
        loadStudentsList();
    });

    // Search filter
    searchStudentsInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            renderStudentsList(allStudents);
            return;
        }

        const filtered = allStudents.filter((s) => {
            return (
                (s.name && s.name.toLowerCase().includes(query)) ||
                (s.email && s.email.toLowerCase().includes(query)) ||
                (s.course && s.course.toLowerCase().includes(query)) ||
                (s.contact && s.contact.includes(query))
            );
        });

        renderStudentsList(filtered);
    });

    async function fetchStudentCount() {
        try {
            const res = await fetch("/api/students");
            if (res.ok) {
                const data = await res.json();
                if (data.success && typeof data.count === "number") {
                    registeredCountBadge.textContent = data.count;
                }
            }
        } catch (err) {
            console.log("Count fetch err:", err);
        }
    }

    async function loadStudentsList() {
        studentsListContainer.innerHTML = `
            <div class="loading-students">
                <div class="spinner-large"></div>
                <p>Fetching records from MongoDB...</p>
            </div>
        `;

        try {
            const res = await fetch("/api/students");
            const data = await res.json();

            if (res.ok && data.success) {
                allStudents = data.students || [];
                registeredCountBadge.textContent = allStudents.length;
                renderStudentsList(allStudents);
            } else {
                studentsListContainer.innerHTML = `
                    <div class="empty-records-state">
                        <i class="fa-solid fa-circle-exclamation" style="color: #ef4444;"></i>
                        <h4>Database Connection Issue</h4>
                        <p>${escapeHtml(data.message || "Failed to load records from MongoDB.")}</p>
                    </div>
                `;
            }
        } catch (error) {
            console.error("Failed to load students:", error);
            studentsListContainer.innerHTML = `
                <div class="empty-records-state">
                    <i class="fa-solid fa-cloud-bolt" style="color: #f59e0b;"></i>
                    <h4>Unable to Connect</h4>
                    <p>Make sure your MongoDB Atlas MONGODB_URI is configured properly in Vercel settings.</p>
                </div>
            `;
        }
    }

    function renderStudentsList(students) {
        if (!students || students.length === 0) {
            studentsListContainer.innerHTML = `
                <div class="empty-records-state">
                    <i class="fa-regular fa-folder-open"></i>
                    <h4>No Records Found</h4>
                    <p>No registered student profiles match your search criteria.</p>
                </div>
            `;
            return;
        }

        studentsListContainer.innerHTML = students
            .map((student) => {
                const formattedDate = student.createdAt
                    ? new Date(student.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                      })
                    : "Recently Registered";

                return `
                <div class="student-record-card" data-id="${student._id}">
                    <div class="student-card-header">
                        <span class="student-card-name">${escapeHtml(student.name)}</span>
                        <span class="student-gender-badge">${escapeHtml(student.gender || "N/A")}</span>
                    </div>

                    <div class="student-card-course">${escapeHtml(student.course || "General")}</div>

                    <div class="student-card-details">
                        <span><i class="fa-regular fa-envelope"></i> ${escapeHtml(student.email)}</span>
                        <span><i class="fa-solid fa-phone"></i> ${escapeHtml(student.contact)}</span>
                        <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(student.address)}</span>
                    </div>

                    <div class="student-card-footer">
                        <span><i class="fa-regular fa-clock"></i> ${formattedDate}</span>
                        <button type="button" class="btn-delete-student" onclick="window.deleteStudentRecord('${student._id}')">
                            <i class="fa-regular fa-trash-can"></i> Delete
                        </button>
                    </div>
                </div>
            `;
            })
            .join("");
    }

    // Window global handler for student deletion
    window.deleteStudentRecord = async function (studentId) {
        if (!confirm("Are you sure you want to remove this student record?")) {
            return;
        }

        try {
            const res = await fetch(`/api/students/${studentId}`, {
                method: "DELETE",
            });
            const data = await res.json();

            if (res.ok && data.success) {
                showToast("Record Deleted", "Student record was removed successfully.", "warning");
                allStudents = allStudents.filter((s) => s._id !== studentId);
                registeredCountBadge.textContent = allStudents.length;
                renderStudentsList(allStudents);
            } else {
                showToast("Delete Failed", data.message || "Could not delete record.", "error");
            }
        } catch (err) {
            console.error("Delete error:", err);
            showToast("Error", "Failed to communicate with server.", "error");
        }
    };

    function escapeHtml(str) {
        if (!str) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
});