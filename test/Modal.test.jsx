import { render } from "@testing-library/react";
import Modal from "../src/components/Modal";

describe("Modal", () => {
  it("matches snapshot when open", () => {
    const { container } = render(
      <Modal isOpen onClose={() => {}}>
        <div>Modal content placeholder</div>
      </Modal>
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});


