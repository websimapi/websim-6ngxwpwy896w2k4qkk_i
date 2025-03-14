import { jsxDEV } from "react/jsx-dev-runtime";
const { useState } = window.React;
function Counter() {
  const [count, setCount] = useState(0);
  return /* @__PURE__ */ jsxDEV("div", { className: "p-8", children: [
    /* @__PURE__ */ jsxDEV("h1", { className: "text-4xl font-bold mb-8", children: "Modern Starter Template" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 10,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "text-lg", children: [
        "Count: ",
        /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-primary", children: count }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 14,
          columnNumber: 18
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 13,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-x-4", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setCount(count + 1),
            className: "bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors",
            children: "Increment"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 18,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setCount(count - 1),
            className: "bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors",
            children: "Decrement"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 25,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 17,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mt-8", children: /* @__PURE__ */ jsxDEV("p", { className: "text-gray-600 italic", children: "Prompt this template to implement your ideas" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 34,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 33,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 12,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 9,
    columnNumber: 5
  }, this);
}
window.Counter = Counter;
