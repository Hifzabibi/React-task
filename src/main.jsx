// import App from './App.jsx'
// import JsxExample from "./components/Jsxexample/JsxExample";
// import JsxExpression from "./components/jsxexpression/JsxExpression";
// import JsxAttribute from "./components/jsxattribute/JsxAttribute";
// import IfStatement from "./components/ifstatement/IfStatement";
// // import Components from "./components/conditional rendering/Components/Components";
// import ReactClass from "./components/reactclass/ReactClass";
// import Props from "./components/props/Props";
// import PropsDestructing from "./components/propsdestructing/PropsDestructing";
// import ReactEvents from "./components/reactevent/ReactEvents";
// import ConditionalRendering from "./components/conditional rendering/ConditionalRendering";
// import ReactPropschildren from "./components/reactpropschildren/ReactPropschildren";
// import ReactList from "./components/reactlist/ReactList";
// import Forms from "./components/Forms/Forms";
// import FormSubmit from "./components/FormSubmit/FormSubmit";
// import TextArea from "./components/textarea/TextArea";
// import ReactSelect from "./components/reactselect/ReactSelect";
// import ReactMultibleInputs from "./components/reactmultibleinputs/ReactMultibleInputs";
// import ReactCheckbox from "./components/reactcheckbox/ReactCheckbox";
// import ReactRadio from "./components/reactradio/ReactRadio";
// import ReactPortals from "./components/reactportals/ReactPortals";
// // import ReactSuspence from "./ReactSuspence";
// import StylingCSS from "./components/stylingcss/StylingCSS";
// import CSSstylingJS from "./components/cssstylingjs/CSSstylingJS";
// import ReactRouter from "./components/reactrouter/ReactRouter";
// import ReactTrasition from "./components/reacttrasition/ReactTrasition";
// import ForwardRef from "./components/Forwardref/ForwardRef";
// // import ReactSass from "./ReactSass"
// // import mystyle from "./mystyle";
// import ReactHOC from "./components/reacthoc/ReactHOC";

// function App() {
//   return (
//     <div>
//       <JsxExample />
//       <JsxExpression />
//       <JsxAttribute />
//       <IfStatement />
//       {/* <Components /> */}
//       <ReactClass />
//       <Props />
//       <PropsDestructing />
//       <ReactEvents />
//       <ConditionalRendering />
//       <ReactPropschildren />
//       <ReactList />
//       <Forms />
//       <FormSubmit />
//       <TextArea />
//       <ReactSelect />
//       <ReactMultibleInputs />
//       <ReactCheckbox />
//       <ReactRadio />
//       <ReactPortals />
//       {/* <ReactSuspence /> */}
//       <StylingCSS />
//       <CSSstylingJS/>
//       <ReactRouter/>
//       <ReactTrasition/>
//       <ForwardRef/>
//       {/* <ReactSass/> */}
//       {/* <mystyle/> */}
//       <ReactHOC/>
//     </div>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
// export default App;


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)