// @vitest-environment jsdom

import { describe, expect, test } from "vitest";
import Counter from "./Counter";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// afterEach(() => {
//   cleanup();
// });

describe("Counter", () => {
  test("start with the counter on 0", () => {
    render(<Counter />);

    screen.debug();

    //const message = document.body.querySelector("h1");

    const message = screen.getByText("Counter", { exact: false });

    //console.log(message);

    expect(message).toHaveTextContent("Counter: 0");

    // expect(message?.textContent).toBe("Counter: 0");
  });

  test.skip("increments by one when increment button is clicked", async () => {
    render(<Counter />);

    // const buttons = document.body.querySelectorAll("button");
    // const incrementButton = buttons[2];
    const message = screen.getByText("Counter", { exact: false });
    const incrementButton = screen.getByRole("button", {
      name: "+",
    });

    //act(() => incrementButton.click());
    await userEvent.click(incrementButton);

    //const message = document.body.querySelector("h1");
    expect(message.textContent).toBe("Counter: 1");
  });

  test.skip("decrements by one when decrement button is clicked", async () => {
    //const user = userEvent.setup();
    // await user.click(element);
    // await user.dblClick(element);
    // await user.hover(element);
    // await user.unhover(element);
    // await user.type(input, "texto a ingresar por el usuario");
    // await user.clear(input);
  });

  test.skip("resets to 0 when reset button is clicked", () => {
    //...
  });
});
