import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import "../../styles/service-tabs.css";
import ServiceForm from "../call-now/ServiceForm";
import { useRouter } from "next/navigation";

// Define service type
interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  category: "elegant" | "occasional" | "all";
}

// Props interface
interface ServiceTabsProps {
  services?: Service[];
}

const ServiceTabs: React.FC<ServiceTabsProps> = ({
  services = defaultServices,
}) => {
  // State for active tab
  const [activeTab, setActiveTab] = useState<"all" | "elegant" | "occasional">(
    "all"
  );

  // Filter services based on active tab
  const filteredServices =
    activeTab === "all"
      ? services
      : services.filter(
          (service) =>
            service.category === activeTab || service.category === "all"
        );

  // For responsive switching on mobile
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [openServiceForm, setOpenServiceForm] = useState<boolean>(false);
  const [selectServiceItem, setSelectedServiceItem] = useState<any>(null);
  const router = useRouter();

  const handleCallNow = () => {
    setOpenServiceForm(!openServiceForm);
  };

  // Function to handle dropdown change
  const handleDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setActiveTab(e.target.value as "all" | "elegant" | "occasional");
  };

  return (
    <div className="service-tabs">
      {/* Tabs for Desktop / Dropdown for Mobile */}
      {isMobile ? (
        <div className="mobile-filter-dropdown">
          <select 
            value={activeTab} 
            onChange={handleDropdownChange}
            className="dropdown-select"
          >
            <option value="all">All Services</option>
            <option value="elegant">Elegant Treatments</option>
            <option value="occasional">Occasional Services</option>
          </select>
        </div>
      ) : (
        <div className="tab-buttons">
          <button
            onClick={() => setActiveTab("all")}
            className={`tab-button ${activeTab === "all" ? "active" : ""}`}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab("elegant")}
            className={`tab-button ${activeTab === "elegant" ? "active" : ""}`}
          >
            Elegant Treatments
          </button>
          <button
            onClick={() => setActiveTab("occasional")}
            className={`tab-button ${activeTab === "occasional" ? "active" : ""}`}
          >
            Occasional Services
          </button>
        </div>
      )}

      {/* Services Grid */}
      <div className="services-grid">
        {filteredServices.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-image-container">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
            <div className="service-content">
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-card-footer">
                <div className="service-price">₹{service.price}/-</div>
                
                  <button
                    className="book-now-button"
                    onClick={() => {
                      setSelectedServiceItem(service);
                      handleCallNow();
                    }}
                  >
                    Book Now
                  </button>
              
              </div>
            </div>
          </div>
        ))}
      </div>
      {openServiceForm && (
        <ServiceForm
          onSubmit={(data: any) => {
            setOpenServiceForm(!openServiceForm);
            router.push(
              `/book-now?name=${data.name}&email=${data?.email}&price=${selectServiceItem?.price}&service=${selectServiceItem?.title}&phone=${data?.phone}&paymentLink=${selectServiceItem?.paymentLink}`
            );
          }}
          title={selectServiceItem.title}
          price={selectServiceItem?.price}
          open={openServiceForm}
          onClose={() => setOpenServiceForm(!openServiceForm)}
        />
      )}
    </div>
  );
};

// Default services data based on the screenshots
const defaultServices: Service[] = [
  {
    id: "1",
    title: "Couple's Glow",
    description:
      "Rejuvenate together. A dual facial experience designed to refresh, relax, and leave both partners glowing.",
    price: "18,999",
    image: "/services/couple_glow.webp",
    category: "elegant",
  },
  {
    id: "2",
    title: "Celebrity Glow",
    description:
      "Designed to rejuvenate and refresh your skin, perfect for a luminous complexion. Feel flawless and camera ready.",
    price: "20,999",
    image: "/services/cel_glow.png",
    category: "elegant",
  },
  {
    id: "3",
    title: "BB Glow",
    description:
      "Non-invasive treatment that provides a natural, radiant complexion. Helps reduce fine lines and leaves a flawless glow.",
    price: "12,999",
    image: "/services/bb_glow.png",
    category: "occasional",
  },
  {
    id: "4",
    title: "Clarifying Glow",
    description:
      "Ideal for tackling blemishes and uneven tone, it leaves your skin smooth, refreshed, and glowing.",
    price: "7,999",
    image: "/services/cal_glow.png",
    category: "occasional",
  },
  {
    id: "5",
    title: "LED Facial Glow",
    description:
      "LED treatment uses targeted light therapy to address various skin concerns, such as acne, wrinkles, and inflammation.",
    price: "6,999",
    image: "/services/led_glow.webp",
    category: "elegant",
  },
  {
    id: "6",
    title: "Under Eye Glow",
    description:
      "Under-eye lightening that reduces dark circles and puffiness, brightening the delicate skin around the eyes.",
    price: "3,999",
    image: "/services/under_eye_glow.png",
    category: "occasional",
  },
];

export default ServiceTabs;
