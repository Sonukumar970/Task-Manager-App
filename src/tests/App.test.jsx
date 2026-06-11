import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";
import App from "./App";

test("adds new task", async () => {
  render(<App />);

  const input =
    screen.getByPlaceholderText(
      "Add a task"
    );

  await userEvent.type(
    input,
    "Buy Milk"
  );

  await userEvent.click(
    screen.getByText("Add")
  );

  expect(
    screen.getByText("Buy Milk")
  ).toBeInTheDocument();
});