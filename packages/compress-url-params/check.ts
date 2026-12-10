import { decodeUrlParams, encodeUrlParams } from "./src";

console.log(
  decodeUrlParams(
    encodeUrlParams([
      { value: "#ff0000", type: "color" },
      { value: new Date(), type: "datetime" },
      { value: new Date(), type: "datetime" },
      { value: "icon-name", type: "icon" },
      { value: "Test Name", type: "text" },
    ]),
    [
      { name: "color", type: "color" },
      { name: "datetime1", type: "datetime" },
      { name: "datetime2", type: "datetime" },
      { name: "icon", type: "icon" },
      { name: "text", type: "text" },
    ],
  ),
);
