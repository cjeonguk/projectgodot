import { Form, useLoaderData, useActionData } from "react-router";
import { sheets } from "~/lib/googleapis";
import { getPirateResponse } from "~/lib/openai";
import type { Route } from "./+types/about";

export const loader = async () => {
  const context = await sheets.spreadsheets.values.get({
    spreadsheetId: "1O7WB9qgYt0E50aO6lZlOEpAV0U4CKmVPqmLJ5C-MbWw",
    range: "시트1!A1:D4",
  });
  return context.data.values;
}

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const userInput = formData.get("userInput");
  return await getPirateResponse(userInput as string);
};

export default function About() {
  const data = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  return (
    <div>
      data[0][0]: {data?.[0]?.[0]}
      <br />
      data[1][1]: {data?.[0]?.[3]}
      <br />
      data[2][2]: {data?.[1]?.[0]}
      <br />
      data[3][3]: {data?.[1]?.[3]}
      <br />
      <Form method="post">
        <input type="text" name="userInput" />
        <button type="submit">Submit</button>
      </Form>
      <div>Pirate Response: {actionData}</div>
    </div>
  );
}