import { render, screen } from "@testing-library/react";
import InfoItem from "@/components/about/InfoItem";

describe("InfoItem", () => {
  it("label və value düzgün render olur", () => {
    render(<InfoItem label="Contact" value="test@gmail.com" />);

    expect(screen.getByText("Contact")).toBeInTheDocument();
    expect(screen.getByText("test@gmail.com")).toBeInTheDocument();
  });

  it("xüsusi className əlavə edilir", () => {
    const { container } = render(
      <InfoItem label="Phone" value="+994501234567" className="opacity-50" />
    );

    expect(container.firstChild).toHaveClass("opacity-50");
  });
});