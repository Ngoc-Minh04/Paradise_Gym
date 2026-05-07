const mockData = {
    members: [
        { id: 1, name: "Lê Hoàng Nam", email: "nam.le@gmail.com", status: "Active", package: "Platinum", joinDate: "2024-01-15", expiryDate: "2025-01-15", hasPT: true, birthday: "1995-05-10", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop" },
        { id: 2, name: "Nguyễn Thu Thảo", email: "thao.nt@yahoo.com", status: "Active", package: "Yoga 1-on-1", joinDate: "2024-02-20", expiryDate: "2024-08-20", isExpiringSoon: true, hasPT: false, birthday: "1998-05-22", image: "https://randomuser.me/api/portraits/women/65.jpg" },
        { id: 3, name: "Trần Anh Đức", email: "duc.tran@outlook.com", status: "Active", package: "90 Days Challenge", joinDate: "2024-03-05", expiryDate: "2024-06-05", hasPT: true, birthday: "1992-06-15", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop" },
        { id: 4, name: "Phạm Minh Quang", email: "quang.pm@gmail.com", status: "Expired", package: "Basic", joinDate: "2023-11-10", expiryDate: "2024-05-01", hasPT: false, birthday: "1990-11-05", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
        { id: 5, name: "Hoàng Thanh Mai", email: "mai.ht@gmail.com", status: "Active", package: "Gold Membership", joinDate: "2024-01-10", expiryDate: "2024-07-10", hasPT: false, birthday: "1997-01-12", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" },
        { id: 6, name: "Vũ Hải Đăng", email: "dang.vh@gmail.com", status: "Active", package: "Platinum", joinDate: "2024-01-20", expiryDate: "2025-01-20", hasPT: true, birthday: "1994-08-30", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" }
    ],
    personalTrainers: [
        { id: 1, name: "Elena Nguyễn", specialty: "Nutrition & Yoga", image: "https://randomuser.me/api/portraits/women/44.jpg" },
        { id: 2, name: "Minh Hằng", specialty: "Hatha Yoga", image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop" },
        { id: 3, name: "Quốc Anh", specialty: "HIIT Intensity", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop" },
        { id: 4, name: "Sơn Tùng", specialty: "Boxing Foundation", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop" },
        { id: 5, name: "Thanh Tùng", specialty: "Bodybuilding", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2adfcd?w=400&h=400&fit=crop" },
        { id: 6, name: "Mai Anh", specialty: "Pilates", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop" },
        { id: 7, name: "Duy Mạnh", specialty: "Powerlifting", image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=400&h=400&fit=crop" },
        { id: 8, name: "Bảo Ngọc", specialty: "Zumba", image: "https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=400&h=400&fit=crop" },
        { id: 9, name: "Hoàng Long", specialty: "Crossfit", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop" },
        { id: 10, name: "Vân Trang", specialty: "Aerobics", image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=400&fit=crop" }
    ],
    checkIns: [
        { id: 1, memberName: "Lê Hoàng Nam", time: "08:15 AM", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100&h=100&fit=crop" },
        { id: 2, memberName: "Nguyễn Thu Thảo", time: "08:30 AM", image: "https://randomuser.me/api/portraits/women/65.jpg" },
        { id: 3, memberName: "Trần Anh Đức", time: "09:00 AM", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" },
        { id: 4, memberName: "Hoàng Thanh Mai", time: "09:15 AM", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
        { id: 5, memberName: "Vũ Hải Đăng", time: "09:45 AM", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" }
    ],
    trainingSchedules: [
        { id: 1, ptName: "Minh Hằng", memberName: "Lê Hoàng Nam", date: "2024-05-10", time: "08:00 AM", endTime: "09:30 AM", type: "Hatha Yoga" },
        { id: 2, ptName: "Quốc Anh", memberName: "Trần Anh Đức", date: "2024-05-10", time: "10:30 AM", endTime: "12:00 PM", type: "HIIT Intensity" },
        { id: 3, ptName: "Sơn Tùng", memberName: "Vũ Hải Đăng", date: "2024-05-11", time: "04:00 PM", endTime: "05:30 PM", type: "Boxing Foundation" }
    ],
    packages: [
        { id: 1, name: "Platinum Membership", price: "12.000.000đ", duration: "12 Tháng", features: ["Full Access 24/7", "5 PT Sessions", "Sauna & Pool", "Free Drinks"], color: "var(--primary)" },
        { id: 2, name: "Gold Membership", price: "7.000.000đ", duration: "6 Tháng", features: ["Full Access 24/7", "2 PT Sessions", "Sauna Access"], color: "var(--secondary)" },
        { id: 3, name: "Basic Package", price: "1.500.000đ", duration: "1 Tháng", features: ["Gym Access Only", "Locker Room"], color: "#607d8b" },
        { id: 4, name: "Yoga Specialist", price: "4.500.000đ", duration: "3 Tháng", features: ["Yoga Classes Only", "1 Consultation"], color: "#9c27b0" }
    ],
    addressData: {
        "Quận 1": ["Phường Bến Nghé", "Phường Bến Thành", "Phường Đa Kao", "Phường Tân Định", "Phường Phạm Ngũ Lão"],
        "Quận 3": ["Phường Võ Thị Sáu", "Phường 1", "Phường 2", "Phường 3", "Phường 4", "Phường 5"],
        "Quận 7": ["Phường Tân Phong", "Phường Tân Kiểng", "Phường Tân Quy", "Phường Phú Mỹ", "Phường Bình Thuận"],
        "Bình Thạnh": ["Phường 1", "Phường 2", "Phường 3", "Phường 11", "Phường 12", "Phường 13", "Phường 25"]
    }
};

window.mockData = mockData;
