import { render, screen } from "@testing-library/react";
import ServiceCard from "@/components/services/ServiceCard";
import { Variants } from "framer-motion";

const mockVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const mockViewport = { once: false, amount: 0.3 };

const mockCard = {
  src: "/icons/test.svg",
  alt: "Test Service",
  title: "Frontend Development",
  desc: "Test description",
  index: 0,
  variants: mockVariants,
  viewport: mockViewport,
};

describe("ServiceCard", () => {
  it("title düzgün render olur", () => {
    render(<ServiceCard {...mockCard} />);
    expect(screen.getByText("Frontend Development")).toBeInTheDocument();
  });

  it("desc düzgün render olur", () => {
    render(<ServiceCard {...mockCard} />);
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("img düzgün alt ilə render olur", () => {
    render(<ServiceCard {...mockCard} />);
    expect(screen.getByAltText("Test Service")).toBeInTheDocument();
  });
});