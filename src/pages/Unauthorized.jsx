export default function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen gap-12 py-8">
      <svg
        className="h-[50vh] aspect-video"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 500 500"
      >
        <g id="freepik--background-simple--inject-3">
          <path d="M55.48,273.73s2.32,72,62.43,120,143.41,51.43,210.84,56,119.23-33.62,127-91.32-43.72-74.64-71.68-140.33S358.64,130.8,299.49,90.4,147.8,74.81,99.29,144,55.48,273.73,55.48,273.73Z" style={{ fill: "#3B82F6" }} />
          <path d="M55.48,273.73s2.32,72,62.43,120,143.41,51.43,210.84,56,119.23-33.62,127-91.32-43.72-74.64-71.68-140.33S358.64,130.8,299.49,90.4,147.8,74.81,99.29,144,55.48,273.73,55.48,273.73Z" style={{ fill: "#fff", opacity: 0.7 }} />
        </g>
        <g id="freepik--Padlock--inject-3">
          <path d="M83.61,179.69V153.92c0-18.24,15.16-33.08,33.79-33.08s33.79,14.84,33.79,33.08v25.77h13.47V153.92c0-25.51-21.2-46.27-47.26-46.27s-47.26,20.76-47.26,46.27v25.77Z" style={{ fill: "none", stroke: "#263238", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.166343341900884px" }} />
          <rect x="65.14" y="179.87" width="103.18" height="85.35" style={{ fill: "none", stroke: "#263238", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.166343341900884px" }} />
          <path d="M127.46,215.32a11.24,11.24,0,0,0-22.47,0,11,11,0,0,0,5.9,9.68L109,244.38h14.45L121.56,225A11,11,0,0,0,127.46,215.32Z" style={{ fill: "none", stroke: "#263238", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.166343341900884px" }} />
        </g>
        <g id="freepik--Character--inject-3">
          <polygon points="232.64 267.99 206.95 266.3 206.95 265.88 203.79 266.09 200.64 265.88 200.64 266.3 174.95 267.99 156 423.79 174.95 423.79 203.16 299.57 204.43 299.57 232.64 423.79 251.59 423.79 232.64 267.99" style={{ fill: "#263238", stroke: "#263238", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.166343341900884px" }} />
          <path d="M156,423.78l-4.63,7.16-14.32,6.32a4.88,4.88,0,0,0-2.52,4.21v5.47h40.84a54.21,54.21,0,0,0,0-8.84c-.42-4.21-.42-14.32-.42-14.32Z" style={{ fill: "#4c4c4c", stroke: "#263238", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.166343341900884px" }} />
          <path d="M134.53,442.31v4.63h40.84s.19-2,.19-4.63Z" style={{ fill: "#263238", stroke: "#263238", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.166343341900884px" }} />
        </g>
      </svg>
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-3xl font-medium text-center">
          You are not authorized
        </h1>
        <p className="text-xl text-center">
          You tried to access a page you did not have prior authorization for.
        </p>
      </div>
    </div>
  );
}
