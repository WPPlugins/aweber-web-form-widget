/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, {
/******/ 				configurable: false,
/******/ 				enumerable: true,
/******/ 				get: getter
/******/ 			});
/******/ 		}
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__icons_icons_js__ = __webpack_require__(1);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__components_select_component_js__ = __webpack_require__(2);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__css_aweber_gutenberg_webform_block_css__ = __webpack_require__(3);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__css_aweber_gutenberg_webform_block_css___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2__css_aweber_gutenberg_webform_block_css__);
function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/*!     aweber_gutenberg_webform_block.js
 *
 *     Create custom AWeber Signup form block in the Gutenberg Editor in wordpress.
 */
var __ = wp.i18n.__; // Import registerBlockType() from wp.blocks

var registerBlockType = wp.blocks.registerBlockType; // wp.element is Gutenberg's thin abstraction layer atop React

var _wp$element = wp.element,
    Component = _wp$element.Component,
    Fragment = _wp$element.Fragment; // Import the AWeber ICONS

 // Import the Select Component to create the Select Dropdown with the Signup forms and Save Button.

 // Import the Stylesheet to style the AWeber Block

 // Register the AWeber Sign up form Block with Gutenberg.

registerBlockType('aweber-signupform-block/aweber-shortcode', {
  title: __('Add an AWeber Sign Up Form'),
  icon: __WEBPACK_IMPORTED_MODULE_0__icons_icons_js__["a" /* default */].aweber,
  category: 'common',
  attributes: {
    selectedShortCode: {
      type: 'string',
      default: ''
    }
  },
  edit: function edit(props) {
    // Create a HTML Image tag.
    function ImageTag(props) {
      return wp.element.createElement("img", {
        src: props.srcattr
      });
    } // Removes the selected shortcode from attributes.


    function removeSelectedShortCode(event) {
      props.setAttributes({
        selectedShortCode: ''
      });
    } // If the user has not selected the signup, then it will show the Dropdown with the list of Signup Forms.


    if (props.attributes.selectedShortCode == '') {
      return wp.element.createElement("div", {
        className: "aweber-placeholder"
      }, wp.element.createElement("div", {
        className: "aweber-placeholer-label"
      }, wp.element.createElement("span", {
        className: "aweber-placeholder-image"
      }, wp.element.createElement(ImageTag, {
        srcattr: gutenberg_php_vars.aweber_logo
      })), wp.element.createElement("span", {
        className: "aweber-placeholder-text"
      }, "Add an AWeber Sign Up Form")), wp.element.createElement("div", {
        className: "aweber-placeholder-content"
      }, wp.element.createElement(__WEBPACK_IMPORTED_MODULE_1__components_select_component_js__["a" /* default */], _extends({
        setAttributes: props.setAttributes
      }, props))));
    } // If user has selected the Signup Form, Show the Shortcode.


    var shortcodeSeperated = props.attributes.selectedShortCode.split('-');
    return wp.element.createElement("div", {
      className: "aweber-placeholder"
    }, wp.element.createElement("div", {
      className: "aweber-placeholer-label"
    }, wp.element.createElement("span", {
      className: "aweber-placeholder-image"
    }, wp.element.createElement(ImageTag, {
      srcattr: gutenberg_php_vars.aweber_logo
    })), wp.element.createElement("span", {
      className: "aweber-placeholder-text"
    }, "Add an AWeber Sign Up Form")), wp.element.createElement("div", {
      className: "aweber-placeholder-content"
    }, wp.element.createElement("label", {
      className: "aweber-shortcode-label"
    }, "Shortcode:"), wp.element.createElement("label", {
      className: "aweber-shortcode-label-content"
    }, "[aweber listid=", shortcodeSeperated[0], " formid=", shortcodeSeperated[1], " formtype=", shortcodeSeperated[2], "]"), wp.element.createElement("br", null), wp.element.createElement("button", {
      type: "button",
      onClick: removeSelectedShortCode,
      className: "aweber-button aweber-small-btn"
    }, "Edit")));
  },
  save: function save(props) {
    // This function is executed, Once the Wordpress homepage loads.
    var shortcodeSeperated = props.attributes.selectedShortCode; // If the Signup Form not selected. then just return empty Div.

    if (shortcodeSeperated === '') {
      return wp.element.createElement("div", null);
    } // Split the shortcode and return the HTML.


    shortcodeSeperated = shortcodeSeperated.split('-');
    return wp.element.createElement("div", null, "[aweber listid=", shortcodeSeperated[0], " formid=", shortcodeSeperated[1], " formtype=", shortcodeSeperated[2], "]");
  }
});

/***/ }),
/* 1 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/*!     Icons.js
 *
 *     Return the AWeber ICONS. 
 */
var icons = {};
icons.aweber = wp.element.createElement("svg", {
  version: "1.0",
  xmlns: "http://www.w3.org/2000/svg",
  width: "344.000000pt",
  height: "344.000000pt",
  viewBox: "0 0 344.000000 344.000000",
  preserveAspectRatio: "xMidYMid meet"
}, wp.element.createElement("g", {
  transform: "translate(0.000000,344.000000) scale(0.100000,-0.100000)",
  fill: "#000000",
  stroke: "none"
}, " ", wp.element.createElement("path", {
  d: "M653 3424 c-258 -56 -489 -251 -592 -499 -63 -149 -61 -119 -61 -1208 0 -1086 -1 -1053 60 -1201 130 -311 429 -516 756 -516 l102 0 -35 93 c-114 305 -214 723 -258 1072 -48 389 -48 841 0 1230 36 287 114 636 200 897 25 75 45 139 45 143 0 10 -156 3 -217 -11z"
}), " ", wp.element.createElement("path", {
  d: "M1420 3323 c-310 -830 -362 -1739 -149 -2603 45 -184 126 -434 189 -585 23 -55 44 -108 47 -117 5 -17 43 -18 613 -18 576 0 611 1 686 20 301 77 537 313 614 614 19 77 20 109 20 1086 0 977 -1 1009 -20 1086 -66 259 -249 471 -496 574 -143 59 -150 60 -834 60 l-626 0 -44 -117z m620 -135 c55 -29 83 -77 77 -134 -3 -31 -21 -66 -70 -135 -190 -273 -312 -579 -364 -910 -24 -154 -24 -470 0 -623 53 -337 166 -619 363 -909 82 -120 91 -155 54 -215 -41 -68 -124 -91 -187 -52 -62 37 -198 245 -300 458 -165 342 -242 712 -230 1107 14 481 166 929 445 1319 41 57 68 84 97 97 52 24 62 24 115 -3z m571 -447 c44 -45 40 -82 -20 -161 -262 -350 -354 -818 -246 -1247 46 -180 144 -386 254 -532 51 -68 55 -109 12 -152 -35 -35 -77 -38 -114 -8 -35 26 -158 211 -206 308 -136 270 -199 592 -173 877 15 161 33 247 82 395 46 139 116 282 199 406 98 147 151 175 212 114z"
})));
/* harmony default export */ __webpack_exports__["a"] = (icons);

/***/ }),
/* 2 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AWeberSelectClass; });
function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

/*!     select_component.js
 *
 *     Return the Select Dropdown with the List of Signup forms and Save button.
 */
// wp.element is Gutenberg's thin abstraction layer atop React
var _wp$element = wp.element,
    Component = _wp$element.Component,
    Fragment = _wp$element.Fragment;

var AWeberSelectClass =
/*#__PURE__*/
function (_Component) {
  _inherits(AWeberSelectClass, _Component);

  function AWeberSelectClass(props) {
    var _this;

    _classCallCheck(this, AWeberSelectClass);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(AWeberSelectClass).call(this, props)); // Set the state of the class.

    _this.state = {
      isLoaded: false,
      error: false,
      selectedShortCode: '',
      errorMessage: '',
      errorClassName: '',
      message: 'Please wait loading the shortcodes.'
    }; // Bind the ON change event.

    _this.shortcodeSelected = _this.shortcodeSelected.bind(_assertThisInitialized(_this));
    _this.saveClicked = _this.saveClicked.bind(_assertThisInitialized(_this));
    _this.createMarkup = _this.createMarkup.bind(_assertThisInitialized(_this));
    return _this;
  }

  _createClass(AWeberSelectClass, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;

      fetch(ajaxurl + '?action=get_aweber_webform_shortcodes').then(function (response) {
        return response.json();
      }).then(function (result) {
        status = result.status;

        if (status === 'error') {
          _this2.setState({
            isLoaded: true,
            error: true,
            errorClassName: 'aweber-block-error',
            message: result.message
          });
        } else {
          var shortcodes = [];
          var options = [];
          var currentListId = result.short_codes[0].list_id;
          var currentListName = result.short_codes[0].list_name;

          for (var i = 0; i < result.short_codes.length; i++) {
            if (currentListId != result.short_codes[i].list_id) {
              shortcodes.push({
                list_id: currentListId,
                list_name: currentListName,
                options: options
              });
              options = [];
              currentListId = result.short_codes[i].list_id;
              currentListName = result.short_codes[i].list_name;
            }

            options.push({
              'name': result.short_codes[i].text,
              'value': result.short_codes[i].value
            });
          }

          if (options.length > 0) {
            shortcodes.push({
              'list_id': currentListId,
              'list_name': currentListName,
              'options': options
            });
          }

          _this2.setState({
            isLoaded: true,
            error: false,
            errorClassName: '',
            shortcodes: shortcodes
          });
        }
      }, function (error) {
        _this2.setState({
          isLoaded: true,
          error: true,
          errorClassName: '',
          message: 'Something went wrong. Please try again.'
        });
      });
    }
  }, {
    key: "shortcodeSelected",
    value: function shortcodeSelected(event) {
      this.setState({
        errorClassName: '',
        selectedShortCode: event.target.value
      });
    }
  }, {
    key: "saveClicked",
    value: function saveClicked(event) {
      if (this.state.selectedShortCode === '') {
        this.setState({
          errorClassName: '',
          errorMessage: 'Please select the Sign Up Form'
        });
        return;
      }

      var setAttributes = this.props.setAttributes;
      setAttributes({
        selectedShortCode: this.state.selectedShortCode
      });
    }
  }, {
    key: "createMarkup",
    value: function createMarkup() {
      // If the error occurred in the backend. the response comes in the HTML format. To render the HTML it, used dangerouslySetInnerHTML
      return {
        __html: this.state.message
      };
    }
  }, {
    key: "render",
    value: function render() {
      if (this.state.isLoaded && !this.state.error) {
        var shortcodes = this.state.shortcodes;
        return wp.element.createElement(React.Fragment, null, wp.element.createElement("select", {
          className: "aweber-dropdown",
          value: this.state.selectedShortCode,
          onChange: this.shortcodeSelected
        }, wp.element.createElement("option", {
          value: ""
        }, "Please select a Sign Up Form"), shortcodes.map(function (shortcode, listkey) {
          return wp.element.createElement("optgroup", {
            key: listkey,
            label: shortcode.list_name
          }, shortcode.options.map(function (option, formkey) {
            return wp.element.createElement("option", {
              key: formkey,
              value: option.value
            }, option.name);
          }));
        })), wp.element.createElement("button", {
          type: "button",
          className: "aweber-button",
          onClick: this.saveClicked
        }, "Save"), wp.element.createElement("span", {
          className: "aweber-error-label"
        }, this.state.errorMessage));
      }

      return wp.element.createElement("div", {
        className: this.state.errorClassName,
        dangerouslySetInnerHTML: this.createMarkup()
      });
    }
  }]);

  return AWeberSelectClass;
}(Component);


;

/***/ }),
/* 3 */
/***/ (function(module, exports, __webpack_require__) {

var content = __webpack_require__(4);

if (typeof content === 'string') {
  content = [[module.i, content, '']];
}

var options = {}

options.insert = "head";
options.singleton = false;

var update = __webpack_require__(6)(content, options);

if (content.locals) {
  module.exports = content.locals;
}


/***/ }),
/* 4 */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(5)(false);
// Module
exports.push([module.i, ".aweber-placeholder {\n\tmargin: 0;\n\tpadding: 1em;\n\tmin-height: 150px;\n\twidth: 100%;\n\ttext-align: center;\n\tfont-size: 13px;\n\ttop: 0;\n\theight: 100%;\n\toverflow: auto;\n\tbackground-color: #8b8b941a;\n\tfont-family: -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Oxygen-Sans,Ubuntu,Cantarell,Helvetica Neue,sans-serif;\n}\n.aweber-placeholer-label {\n\tfont-weight: 600;\n\tmargin-bottom: 5px;\n\tfont-size: 15px;\n\tfont-family: sans-serif;\n}\n.aweber-dropdown {\n\twidth: 70%;\n}\n.aweber-button {\n\tfont-size: 15px;\n\tcolor: #555;\n\tbackground-color: #f7f7f7;\n\tborder: 1px solid #cccccc;\n\tborder-radius: 5px;\n\tpadding: 5px 15px;\n\t-moz-transition: all 0.8s;\n\t-webkit-transition: all 0.8s;\n\ttransition: all 0.8s;\n\tbox-shadow: inset 0 -1px 0 #ccc;\n\tmargin-left: 10px;\n\tcursor: pointer;\n\tvertical-align: middle;\n}\n.aweber-placeholder-image {\n\twidth: 25px;\n    display: inline-block;\n    margin-top: 10px;\n    vertical-align: middle;\n}\n.aweber-placeholder-text {\n\tdisplay: inline-block;\n    vertical-align: middle;\n    margin-left: 10px;\n}\n.aweber-shortcode-label {\n\tfont-size: 15px;\n    margin-right: 10px;\n    font-weight: bold;\n}\n.aweber-shortcode-label-content {\n\tfont-size: 14px;\n}\n.aweber-small-btn {\n\tpadding: .25rem .5rem;\n    line-height: 1.5;\n    border-radius: .2rem;\n}\n.aweber-error-label {\n\tfont-size: 10px;\n    display: block;\n    text-align: center;\n    color: #ec1111;\n}\n.aweber-block-error {\n\tdisplay: inline;\n    padding: .2em .6em .3em;\n    font-weight: 700;\n    line-height: 1;\n    color: #fff;\n    vertical-align: baseline;\n    border-radius: .25em;\n    background-color: #d9534f;\n    vertical-align: middle;\n}\n.aweber-block-error a, .aweber-block-error a:hover {\n\tcolor: #fff !important;\n}\n", ""]);


/***/ }),
/* 5 */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (useSourceMap) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item, useSourceMap);

      if (item[2]) {
        return "@media ".concat(item[2], "{").concat(content, "}");
      }

      return content;
    }).join('');
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery) {
    if (typeof modules === 'string') {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, '']];
    }

    var alreadyImportedModules = {};

    for (var i = 0; i < this.length; i++) {
      // eslint-disable-next-line prefer-destructuring
      var id = this[i][0];

      if (id != null) {
        alreadyImportedModules[id] = true;
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = modules[_i]; // skip already imported module
      // this implementation is not 100% perfect for weird media query combinations
      // when a module is imported multiple times with different media queries.
      // I hope this will never occur (Hey this way we have smaller bundles)

      if (item[0] == null || !alreadyImportedModules[item[0]]) {
        if (mediaQuery && !item[2]) {
          item[2] = mediaQuery;
        } else if (mediaQuery) {
          item[2] = "(".concat(item[2], ") and (").concat(mediaQuery, ")");
        }

        list.push(item);
      }
    }
  };

  return list;
};

function cssWithMappingToString(item, useSourceMap) {
  var content = item[1] || ''; // eslint-disable-next-line prefer-destructuring

  var cssMapping = item[3];

  if (!cssMapping) {
    return content;
  }

  if (useSourceMap && typeof btoa === 'function') {
    var sourceMapping = toComment(cssMapping);
    var sourceURLs = cssMapping.sources.map(function (source) {
      return "/*# sourceURL=".concat(cssMapping.sourceRoot).concat(source, " */");
    });
    return [content].concat(sourceURLs).concat([sourceMapping]).join('\n');
  }

  return [content].join('\n');
} // Adapted from convert-source-map (MIT)


function toComment(sourceMap) {
  // eslint-disable-next-line no-undef
  var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap))));
  var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
  return "/*# ".concat(data, " */");
}

/***/ }),
/* 6 */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var stylesInDom = {};

var isOldIE = function isOldIE() {
  var memo;
  return function memorize() {
    if (typeof memo === 'undefined') {
      // Test for IE <= 9 as proposed by Browserhacks
      // @see http://browserhacks.com/#hack-e71d8692f65334173fee715c222cb805
      // Tests for existence of standard globals is to allow style-loader
      // to operate correctly into non-standard environments
      // @see https://github.com/webpack-contrib/style-loader/issues/177
      memo = Boolean(window && document && document.all && !window.atob);
    }

    return memo;
  };
}();

var getTarget = function getTarget() {
  var memo = {};
  return function memorize(target) {
    if (typeof memo[target] === 'undefined') {
      var styleTarget = document.querySelector(target); // Special case to return head of iframe instead of iframe itself

      if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
        try {
          // This will throw an exception if access to iframe is blocked
          // due to cross-origin restrictions
          styleTarget = styleTarget.contentDocument.head;
        } catch (e) {
          // istanbul ignore next
          styleTarget = null;
        }
      }

      memo[target] = styleTarget;
    }

    return memo[target];
  };
}();

function listToStyles(list, options) {
  var styles = [];
  var newStyles = {};

  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var css = item[1];
    var media = item[2];
    var sourceMap = item[3];
    var part = {
      css: css,
      media: media,
      sourceMap: sourceMap
    };

    if (!newStyles[id]) {
      styles.push(newStyles[id] = {
        id: id,
        parts: [part]
      });
    } else {
      newStyles[id].parts.push(part);
    }
  }

  return styles;
}

function addStylesToDom(styles, options) {
  for (var i = 0; i < styles.length; i++) {
    var item = styles[i];
    var domStyle = stylesInDom[item.id];
    var j = 0;

    if (domStyle) {
      domStyle.refs++;

      for (; j < domStyle.parts.length; j++) {
        domStyle.parts[j](item.parts[j]);
      }

      for (; j < item.parts.length; j++) {
        domStyle.parts.push(addStyle(item.parts[j], options));
      }
    } else {
      var parts = [];

      for (; j < item.parts.length; j++) {
        parts.push(addStyle(item.parts[j], options));
      }

      stylesInDom[item.id] = {
        id: item.id,
        refs: 1,
        parts: parts
      };
    }
  }
}

function insertStyleElement(options) {
  var style = document.createElement('style');

  if (typeof options.attributes.nonce === 'undefined') {
    var nonce =  true ? __webpack_require__.nc : null;

    if (nonce) {
      options.attributes.nonce = nonce;
    }
  }

  Object.keys(options.attributes).forEach(function (key) {
    style.setAttribute(key, options.attributes[key]);
  });

  if (typeof options.insert === 'function') {
    options.insert(style);
  } else {
    var target = getTarget(options.insert || 'head');

    if (!target) {
      throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
    }

    target.appendChild(style);
  }

  return style;
}

function removeStyleElement(style) {
  // istanbul ignore if
  if (style.parentNode === null) {
    return false;
  }

  style.parentNode.removeChild(style);
}
/* istanbul ignore next  */


var replaceText = function replaceText() {
  var textStore = [];
  return function replace(index, replacement) {
    textStore[index] = replacement;
    return textStore.filter(Boolean).join('\n');
  };
}();

function applyToSingletonTag(style, index, remove, obj) {
  var css = remove ? '' : obj.css; // For old IE

  /* istanbul ignore if  */

  if (style.styleSheet) {
    style.styleSheet.cssText = replaceText(index, css);
  } else {
    var cssNode = document.createTextNode(css);
    var childNodes = style.childNodes;

    if (childNodes[index]) {
      style.removeChild(childNodes[index]);
    }

    if (childNodes.length) {
      style.insertBefore(cssNode, childNodes[index]);
    } else {
      style.appendChild(cssNode);
    }
  }
}

function applyToTag(style, options, obj) {
  var css = obj.css;
  var media = obj.media;
  var sourceMap = obj.sourceMap;

  if (media) {
    style.setAttribute('media', media);
  }

  if (sourceMap && btoa) {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  } // For old IE

  /* istanbul ignore if  */


  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    while (style.firstChild) {
      style.removeChild(style.firstChild);
    }

    style.appendChild(document.createTextNode(css));
  }
}

var singleton = null;
var singletonCounter = 0;

function addStyle(obj, options) {
  var style;
  var update;
  var remove;

  if (options.singleton) {
    var styleIndex = singletonCounter++;
    style = singleton || (singleton = insertStyleElement(options));
    update = applyToSingletonTag.bind(null, style, styleIndex, false);
    remove = applyToSingletonTag.bind(null, style, styleIndex, true);
  } else {
    style = insertStyleElement(options);
    update = applyToTag.bind(null, style, options);

    remove = function remove() {
      removeStyleElement(style);
    };
  }

  update(obj);
  return function updateStyle(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap) {
        return;
      }

      update(obj = newObj);
    } else {
      remove();
    }
  };
}

module.exports = function (list, options) {
  options = options || {};
  options.attributes = typeof options.attributes === 'object' ? options.attributes : {}; // Force single-tag solution on IE6-9, which has a hard limit on the # of <style>
  // tags it will allow on a page

  if (!options.singleton && typeof options.singleton !== 'boolean') {
    options.singleton = isOldIE();
  }

  var styles = listToStyles(list, options);
  addStylesToDom(styles, options);
  return function update(newList) {
    var mayRemove = [];

    for (var i = 0; i < styles.length; i++) {
      var item = styles[i];
      var domStyle = stylesInDom[item.id];

      if (domStyle) {
        domStyle.refs--;
        mayRemove.push(domStyle);
      }
    }

    if (newList) {
      var newStyles = listToStyles(newList, options);
      addStylesToDom(newStyles, options);
    }

    for (var _i = 0; _i < mayRemove.length; _i++) {
      var _domStyle = mayRemove[_i];

      if (_domStyle.refs === 0) {
        for (var j = 0; j < _domStyle.parts.length; j++) {
          _domStyle.parts[j]();
        }

        delete stylesInDom[_domStyle.id];
      }
    }
  };
};

/***/ })
/******/ ]);