import { render } from "@testing-library/react";
import Hero from "../src/components/Hero";

describe("Hero", () => {
  it("renders consistently", () => {
    const { container } = render(<Hero />);
    expect(container.firstChild).toMatchSnapshot();
  });
});


