import React from "react";
import "./App.css";

import JsxExample from "./components/Jsxexample/JsxExample";
import JsxExpression from "./components/jsxexpression/JsxExpression";
import JsxAttribute from "./components/jsxattribute/JsxAttribute";
import IfStatement from "./components/ifstatement/IfStatement";
import ReactClass from "./components/reactclass/ReactClass";
import Props from "./components/props/Props";
import PropsDestructing from "./components/propsdestructing/PropsDestructing";
import ReactEvents from "./components/reactevent/ReactEvents";
import ReactPropschildren from "./components/reactpropschildren/ReactPropschildren";
import ReactList from "./components/reactlist/ReactList";
import Forms from "./components/Forms/Forms";
import FormSubmit from "./components/FormSubmit/FormSubmit";
import TextArea from "./components/textarea/TextArea";
import ReactSelect from "./components/reactselect/ReactSelect";
import ReactMultibleInputs from "./components/reactmultibleinputs/ReactMultibleInputs";
import ReactCheckbox from "./components/reactcheckbox/ReactCheckbox";
import ReactRadio from "./components/reactradio/ReactRadio";
import ReactPortals from "./components/reactportals/ReactPortals";
// import StylingCSS from "./components/stylingcss/StylingCSS";
import CSSstylingJS from "./components/cssstylingjs/CSSstylingJS";
// import ReactRouter from "./components/reactrouter/ReactRouter";
import ReactTrasition from "./components/reacttrasition/ReactTrasition";
import ForwardRef from "./components/Forwardref/ForwardRef";
import ReactHOC from "./components/reacthoc/ReactHOC";



function App() {
  return (
    <div>
      <JsxExample />
     <JsxExpression />
       <JsxAttribute />
       <IfStatement />
      <ReactClass />
      <Props /> 
      <PropsDestructing />
      <ReactEvents />
      <ReactPropschildren />
      <ReactList />
      <Forms />
      <FormSubmit />
      <TextArea />
      <ReactSelect />
      <ReactMultibleInputs />
      <ReactCheckbox />
      <ReactRadio />
      <ReactPortals />
      {/* <StylingCSS /> */}
      <CSSstylingJS />
      {/* <ReactRouter /> */}
      <ReactTrasition />
      <ForwardRef />
      <ReactHOC />
    </div>
  );
}

export default App;
