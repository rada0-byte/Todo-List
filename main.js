/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nbody {\n  font-family: Arial, sans-serif;\n  background: #f5f6fa;\n  color: #252a36;\n}\n\nbutton {\n  cursor: pointer;\n  border: none;\n  font: inherit;\n}\n\n.app {\n  min-height: 100vh;\n}\n\n.header {\n  background: #252a36;\n  color: white;\n  padding: 20px 35px;\n}\n\n.header h1 {\n  font-size: 24px;\n}\n\n.workspace {\n  display: flex;\n  min-height: calc(100vh - 65px);\n}\n\n.sidebar {\n  width: 260px;\n  background: white;\n  padding: 25px 20px;\n  border-right: 1px solid #e5e7eb;\n}\n\n.sidebar h2 {\n  font-size: 16px;\n  margin-bottom: 20px;\n}\n\n#project-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.project-item {\n  padding: 11px;\n  border-radius: 7px;\n  cursor: pointer;\n}\n\n.project-item:hover,\n.project-item.active {\n  background: #eef0ff;\n  color: #5145cd;\n}\n\n#add-project-btn {\n  margin-top: 20px;\n  background: transparent;\n  color: #5145cd;\n  padding: 10px;\n}\n\n.main-content {\n  flex: 1;\n  padding: 40px;\n}\n\n.content-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 30px;\n}\n\n.content-header h2 {\n  font-size: 25px;\n}\n\n#add-task-btn {\n  background: #5145cd;\n  color: white;\n  padding: 11px 17px;\n  border-radius: 7px;\n}\n\n#task-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.task-item {\n  background: white;\n  padding: 18px;\n  border-radius: 9px;\n  border: 1px solid #e5e7eb;\n}\n\n@media (max-width: 650px) {\n  .workspace {\n    flex-direction: column;\n  }\n\n  .sidebar {\n    width: 100%;\n    border-right: none;\n    border-bottom: 1px solid #e5e7eb;\n  }\n\n  .main-content {\n    padding: 22px;\n  }\n}\n\n/* Modal Styles */\n.modal {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  justify-content: center;\n  align-items: center;\n  padding: 20px;\n}\n\n.modal-content {\n  background: white;\n  width: 100%;\n  max-width: 450px;\n  padding: 25px;\n  border-radius: 12px;\n}\n\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 25px;\n}\n\n#close-task-modal {\n  background: transparent;\n  font-size: 25px;\n}\n\n#task-form {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n\n.form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n\n.form-group input,\n.form-group textarea,\n.form-group select {\n  padding: 11px;\n  border: 1px solid #d1d5db;\n  border-radius: 7px;\n  font: inherit;\n  width: 100%;\n}\n\n.form-group textarea {\n  resize: vertical;\n  min-height: 90px;\n}\n\n.submit-task-btn {\n  background: #5145cd;\n  color: white;\n  padding: 12px;\n  border-radius: 7px;\n}\ntask-item.completed {\n  opacity: 0.6;\n}\n\n.task-item.completed h3 {\n  text-decoration: line-through;\n}\n.task-details {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: 12px;\n  font-size: 13px;\n}\n\n.priority-badge {\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-weight: bold;\n  text-transform: capitalize;\n}\n\n.priority-high {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n\n.priority-medium {\n  background: #fef3c7;\n  color: #92400e;\n}\n\n.priority-low {\n  background: #dcfce7;\n  color: #166534;\n}\n.delete-task-btn,\n.edit-task-btn {\n  margin-right: 10px;\n  background: transparent;\n  color: black;\n  font-size: 16px;\n}\n/* Sidebar */\n.sidebar {\n  background: #a9cef5;\n}\n\n/* Task cards */\n.task-item {\n  background: #a9cef5;\n  padding: 18px;\n  border-radius: 9px;\n  border: 1px solid #d4e7fa;\n}\n\n.project-item {\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n\n.project-item button {\n  background: transparent;\n  color: #777;\n  font-size: 18px;\n  padding: 6px;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n\n.project-item button:hover {\n  color: #dc2626;\n}\n\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 15px;\n  padding: 60px 20px;\n}\n\n.empty-state-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 65px;\n  height: 65px;\n  border-radius: 50%;\n  background: #eaf4ff;\n  color: #5145cd;\n  font-size: 32px;\n}\n\n.empty-state p {\n  color: #777;\n  max-width: 350px;\n}\n\n.empty-state button {\n  background: #5145cd;\n  color: white;\n  padding: 12px 18px;\n  border-radius: 7px;\n}\n\n.empty-state button:hover {\n  background: #4035ad;\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://todo-list/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://todo-list/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/DOM.js"
/*!********************!*\
  !*** ./src/DOM.js ***!
  \********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderProjects: () => (/* binding */ renderProjects),\n/* harmony export */   renderTasks: () => (/* binding */ renderTasks)\n/* harmony export */ });\n/* harmony import */ var _storage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storage.js */ \"./src/storage.js\");\n\n\nfunction renderTasks(project, workspace) {\n  const taskList = document.querySelector(\"#task-list\");\n  taskList.replaceChildren();\n\n  document.querySelector(\"#project-title\").textContent =\n    `${project.name} Tasks`;\n\n  const tasks = project.getTasks();\n\n  if (tasks.length === 0) {\n    const emptyState = document.createElement(\"div\");\n    emptyState.classList.add(\"empty-state\");\n\n    const icon = document.createElement(\"div\");\n    icon.classList.add(\"empty-state-icon\");\n    icon.textContent = \"✓\";\n\n    const message = document.createElement(\"h3\");\n    message.textContent = \"No tasks yet\";\n\n    const description = document.createElement(\"p\");\n    description.textContent =\n      \"You don't have any tasks yet. Add a task to get started.\";\n\n    const createButton = document.createElement(\"button\");\n    createButton.textContent = \"+ Create your first task\";\n    createButton.addEventListener(\"click\", () => {\n      document.querySelector(\"#task-modal\").style.display = \"flex\";\n    });\n\n    emptyState.append(icon, message, description, createButton);\n    taskList.appendChild(emptyState);\n\n    return;\n  }\n\n  tasks.forEach((task) => {\n    const taskElement = document.createElement(\"div\");\n    taskElement.classList.add(\"task-item\");\n    taskElement.classList.toggle(\"completed\", task.completed);\n    const taskTitle = document.createElement(\"h3\");\n    taskTitle.textContent = task.title;\n    taskElement.appendChild(taskTitle);\n\n    const taskDescription = document.createElement(\"p\");\n    taskDescription.textContent = task.description;\n    taskElement.appendChild(taskDescription);\n\n    const taskDetails = document.createElement(\"div\");\n    taskDetails.classList.add(\"task-details\");\n\n    const dueDate = document.createElement(\"span\");\n    dueDate.textContent = task.dueDate;\n\n    const priorityBadge = document.createElement(\"span\");\n    priorityBadge.textContent = task.priority;\n    priorityBadge.classList.add(\"priority-badge\", `priority-${task.priority}`);\n\n    taskDetails.append(dueDate, priorityBadge);\n    taskElement.appendChild(taskDetails);\n\n    const taskCheckbox = document.createElement(\"input\");\n    taskCheckbox.type = \"checkbox\";\n    taskCheckbox.checked = task.completed;\n    taskCheckbox.addEventListener(\"change\", () => {\n      task.completed = taskCheckbox.checked;\n      taskElement.classList.toggle(\"completed\", task.completed);\n      (0,_storage_js__WEBPACK_IMPORTED_MODULE_0__.saveWorkspace)(workspace);\n    });\n    taskElement.appendChild(taskCheckbox);\n\n    const deleteButton = document.createElement(\"button\");\n    deleteButton.textContent = \"Delete\";\n    deleteButton.classList.add(\"delete-task-btn\");\n    deleteButton.addEventListener(\"click\", () => {\n      const confirmed = confirm(\n        `Are you sure you want to delete \"${task.title}\"?`,\n      );\n\n      if (confirmed) {\n        project.deleteTask(task);\n        (0,_storage_js__WEBPACK_IMPORTED_MODULE_0__.saveWorkspace)(workspace);\n        renderTasks(project, workspace);\n      }\n    });\n    taskElement.appendChild(deleteButton);\n\n    const editButton = document.createElement(\"button\");\n    editButton.textContent = \"Edit\";\n    editButton.classList.add(\"edit-task-btn\");\n    editButton.addEventListener(\"click\", () => {\n      const newTitle = prompt(\"Enter new task title:\", task.title);\n      const newDescription = prompt(\n        \"Enter new task description:\",\n        task.description,\n      );\n      const newDueDate = prompt(\"Enter new due date:\", task.dueDate);\n      const newPriority = prompt(\n        \"Enter new priority (low, medium, high):\",\n        task.priority,\n      );\n      const priority = newPriority?.trim().toLowerCase();\n      if (\n        newTitle?.trim() &&\n        newDescription?.trim() &&\n        newDueDate?.trim() &&\n        [\"low\", \"medium\", \"high\"].includes(priority)\n      ) {\n        task.updateTask({\n          title: newTitle.trim(),\n          description: newDescription.trim(),\n          dueDate: newDueDate.trim(),\n          priority,\n        });\n        renderTasks(project, workspace);\n        (0,_storage_js__WEBPACK_IMPORTED_MODULE_0__.saveWorkspace)(workspace);\n      }\n    });\n    taskElement.appendChild(editButton);\n    taskList.appendChild(taskElement);\n  });\n}\n\nfunction renderProjects(workspace, currentProject, onProjectSelect) {\n  const projectList = document.querySelector(\"#project-list\");\n\n  projectList.replaceChildren();\n\n  const projects = workspace.getProjects();\n\n  projects.forEach((project) => {\n    const projectElement = document.createElement(\"div\");\n\n    projectElement.classList.add(\"project-item\");\n    projectElement.classList.toggle(\"active\", project.id === currentProject.id);\n    projectElement.textContent = project.name;\n    projectElement.addEventListener(\"click\", () => {\n      onProjectSelect(project);\n    });\n\n    projectList.appendChild(projectElement);\n\n    const deleteProjectButton = document.createElement(\"button\");\n    deleteProjectButton.textContent = \"x\";\n    deleteProjectButton.addEventListener(\"click\", (e) => {\n      e.stopPropagation();\n\n      if (workspace.projects.length <= 1) {\n        alert(\"You must keep at least one project!\");\n        return;\n      }\n\n      const confirmed = confirm(\n        `Are you sure you want to delete \"${project.name}\"?`,\n      );\n\n      if (!confirmed) return;\n\n      workspace.deleteProject(project.id);\n      (0,_storage_js__WEBPACK_IMPORTED_MODULE_0__.saveWorkspace)(workspace);\n\n      if (currentProject.id === project.id) {\n        onProjectSelect(workspace.getProjects()[0]);\n      } else {\n        renderProjects(workspace, currentProject, onProjectSelect);\n      }\n    });\n\n    projectElement.appendChild(deleteProjectButton);\n  });\n}\n\n\n//# sourceURL=webpack://todo-list/./src/DOM.js?\n}");

/***/ },

/***/ "./src/Task.js"
/*!*********************!*\
  !*** ./src/Task.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createTask(title, description, dueDate, priority) {\n  return {\n    id: crypto.randomUUID(),\n    title,\n    description,\n    dueDate,\n    priority,\n    completed: false,\n    toggleComplete() {\n      this.completed = !this.completed;\n    },\n    updateTask(updates) {\n      const { title, description, dueDate, priority } = updates;\n\n      if (title !== undefined) this.title = title;\n      if (description !== undefined) this.description = description;\n      if (dueDate !== undefined) this.dueDate = dueDate;\n      if (priority !== undefined) this.priority = priority;\n    },\n  };\n}\n// const task1 = createTask(\n//   \"Study JavaScript\",\n//   \"Revise objects\",\n//   \"2026-12-05\",\n//   \"high\",\n// );\n\n// task1.toggleComplete();\n\n// console.log(task1.completed); // true\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createTask);\n\n\n//# sourceURL=webpack://todo-list/./src/Task.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _workspace_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./workspace.js */ \"./src/workspace.js\");\n/* harmony import */ var _Task_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Task.js */ \"./src/Task.js\");\n/* harmony import */ var _DOM_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./DOM.js */ \"./src/DOM.js\");\n/* harmony import */ var _storage_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./storage.js */ \"./src/storage.js\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n\n\n\n\n\n\nlet workspace = (0,_workspace_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\nlet currentProject = workspace.getProjects()[0];\n\nconst addTaskButton = document.querySelector(\"#add-task-btn\");\nconst taskModal = document.querySelector(\"#task-modal\");\nconst closeTaskModalButton = document.querySelector(\"#close-task-modal\");\nconst taskForm = document.querySelector(\"#task-form\");\n\ncloseTaskModalButton.addEventListener(\"click\", () => {\n  taskModal.style.display = \"none\";\n});\n\naddTaskButton.addEventListener(\"click\", () => {\n  taskModal.style.display = \"flex\";\n});\n\ntaskForm.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n\n  const taskTitle = document.querySelector(\"#task-title\").value;\n  const taskDescription = document.querySelector(\"#task-description\").value;\n  const taskDueDate = document.querySelector(\"#task-due-date\").value;\n  const taskPriority = document.querySelector(\"#task-priority\").value;\n\n  if (\n    taskTitle?.trim() &&\n    taskDescription?.trim() &&\n    taskDueDate?.trim() &&\n    [\"low\", \"medium\", \"high\"].includes(taskPriority)\n  ) {\n    const task = (0,_Task_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(\n      taskTitle.trim(),\n      taskDescription.trim(),\n      taskDueDate.trim(),\n      taskPriority,\n    );\n\n    currentProject.addTask(task);\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_3__.saveWorkspace)(workspace);\n    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_2__.renderTasks)(currentProject, workspace);\n    taskModal.style.display = \"none\";\n    taskForm.reset();\n  }\n});\n\nconst addProjectButton = document.querySelector(\"#add-project-btn\");\n\nfunction selectProject(project) {\n  currentProject = project;\n  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_2__.renderProjects)(workspace, currentProject, selectProject);\n  (0,_DOM_js__WEBPACK_IMPORTED_MODULE_2__.renderTasks)(currentProject, workspace);\n}\n\naddProjectButton.addEventListener(\"click\", () => {\n  const projectName = prompt(\"Enter project name:\");\n\n  if (projectName?.trim()) {\n    workspace.addProject(projectName.trim());\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_3__.saveWorkspace)(workspace);\n    (0,_DOM_js__WEBPACK_IMPORTED_MODULE_2__.renderProjects)(workspace, currentProject, selectProject);\n  }\n});\n\nconst loadedWorkspace = (0,_storage_js__WEBPACK_IMPORTED_MODULE_3__.loadWorkspace)();\n\nif (loadedWorkspace) {\n  workspace = loadedWorkspace;\n}\n\n// example task for the inbox project\nconst inbox = workspace.getProjects()[0];\n\n// inbox.addTask(\n//   createTask(\"Study JavaScript\", \"Example Task\", \"2026-12-05\", \"high\"),\n// );\n\n(0,_DOM_js__WEBPACK_IMPORTED_MODULE_2__.renderTasks)(inbox);\n\ncurrentProject = workspace.getProjects()[0];\n\n(0,_DOM_js__WEBPACK_IMPORTED_MODULE_2__.renderProjects)(workspace, currentProject, selectProject);\n(0,_DOM_js__WEBPACK_IMPORTED_MODULE_2__.renderTasks)(currentProject, workspace);\n\n\n//# sourceURL=webpack://todo-list/./src/index.js?\n}");

/***/ },

/***/ "./src/project.js"
/*!************************!*\
  !*** ./src/project.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createProject(name) {\n  return {\n    name: name,\n    id: crypto.randomUUID(),\n    tasks: [],\n\n    addTask(task) {\n      this.tasks.push(task);\n    },\n    deleteTask(task) {\n      this.tasks = this.tasks.filter((current) => current.id !== task.id);\n    },\n\n    getTask(taskId) {\n      return this.tasks.find((item) => taskId === item.id);\n    },\n    getTasks() {\n      return [...this.tasks];\n    },\n    renameProject(newName) {\n      this.name = newName;\n    },\n  };\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createProject);\n\n\n//# sourceURL=webpack://todo-list/./src/project.js?\n}");

/***/ },

/***/ "./src/storage.js"
/*!************************!*\
  !*** ./src/storage.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadWorkspace: () => (/* binding */ loadWorkspace),\n/* harmony export */   saveWorkspace: () => (/* binding */ saveWorkspace)\n/* harmony export */ });\n/* harmony import */ var _workspace_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./workspace.js */ \"./src/workspace.js\");\n/* harmony import */ var _project_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./project.js */ \"./src/project.js\");\n/* harmony import */ var _Task_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Task.js */ \"./src/Task.js\");\n\n\n\n\nfunction saveWorkspace(workspace) {\n  const projects = workspace.getProjects();\n\n  const workspaceData = projects.map((project) => {\n    return {\n      id: project.id,\n      name: project.name,\n      tasks: project.getTasks().map((task) => {\n        return {\n          id: task.id,\n          title: task.title,\n          description: task.description,\n          dueDate: task.dueDate,\n          priority: task.priority,\n          completed: task.completed,\n        };\n      }),\n    };\n  });\n\n  localStorage.setItem(\n    \"workspace\",\n    JSON.stringify({\n      projects: workspaceData,\n    }),\n  );\n}\n\nfunction loadWorkspace() {\n  const savedWorkspace = localStorage.getItem(\"workspace\");\n\n  if (!savedWorkspace) return null;\n\n  const parsedWorkspace = JSON.parse(savedWorkspace);\n  const loadedWorkspace = (0,_workspace_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n\n  // Remove the automatically created Inbox.\n  // We'll restore all projects from saved data instead.\n  loadedWorkspace.projects = [];\n\n  parsedWorkspace.projects.forEach((projectData) => {\n    const project = (0,_project_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(projectData.name);\n    project.id = projectData.id;\n\n    projectData.tasks.forEach((taskData) => {\n      const task = (0,_Task_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n        taskData.title,\n        taskData.description,\n        taskData.dueDate,\n        taskData.priority,\n      );\n\n      task.id = taskData.id;\n      task.completed = taskData.completed;\n\n      project.addTask(task);\n    });\n\n    loadedWorkspace.projects.push(project);\n  });\n\n  return loadedWorkspace;\n}\n;\n\n\n//# sourceURL=webpack://todo-list/./src/storage.js?\n}");

/***/ },

/***/ "./src/workspace.js"
/*!**************************!*\
  !*** ./src/workspace.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./project.js */ \"./src/project.js\");\n\n\nfunction createWorkspace() {\n  const defaultProject = (0,_project_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(\"Inbox\");\n  return {\n    projects: [defaultProject],\n\n    addProject(name) {\n      const newProject = (0,_project_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(name);\n      this.projects.push(newProject);\n    },\n    deleteProject(projectId) {\n      if (this.projects.length <= 1) return;\n\n      this.projects = this.projects.filter(\n        (project) => project.id !== projectId,\n      );\n    },\n    getProject(projectId) {\n      return this.projects.find((item) => item.id === projectId);\n    },\n    getProjects() {\n      return [...this.projects];\n    },\n  };\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createWorkspace);\n\n\n//# sourceURL=webpack://todo-list/./src/workspace.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;