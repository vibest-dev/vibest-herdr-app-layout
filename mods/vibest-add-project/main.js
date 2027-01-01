var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);

// node_modules/.pnpm/cronstrue@3.71.0_patch_hash=bda5bf8a0f21168db31e9bdc8897c5559164d4d7fff837b707f5ed2bbad80e7d/node_modules/cronstrue/dist/cronstrue.js
var require_cronstrue = __commonJS(function(exports, module) {
  (function webpackUniversalModuleDefinition(root, factory) {
    if (typeof exports === "object" && typeof module === "object")
      module.exports = factory();
    else if (typeof define === "function" && define.amd)
      define("cronstrue", [], factory);
    else if (typeof exports === "object")
      exports["cronstrue"] = factory();
    else
      root["cronstrue"] = factory();
  })(globalThis, () => {
    return (() => {
      "use strict";
      var __webpack_modules__ = {
        6949(__unused_webpack_module, exports2, __webpack_require__) {
          Object.defineProperty(exports2, "__esModule", { value: true });
          exports2.CronParser = undefined;
          var rangeValidator_1 = __webpack_require__(9515);
          var DAYS = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };
          var MONTHS = {
            JAN: 1,
            FEB: 2,
            MAR: 3,
            APR: 4,
            MAY: 5,
            JUN: 6,
            JUL: 7,
            AUG: 8,
            SEP: 9,
            OCT: 10,
            NOV: 11,
            DEC: 12
          };
          var STEP_RANGE_THROUGH = { 4: "12", 5: "6", 6: "9999" };
          var CronParser = function() {
            function CronParser(expression, dayOfWeekStartIndexZero, monthStartIndexZero, logicalAndDayFields) {
              if (dayOfWeekStartIndexZero === undefined) {
                dayOfWeekStartIndexZero = true;
              }
              if (monthStartIndexZero === undefined) {
                monthStartIndexZero = false;
              }
              if (logicalAndDayFields === undefined) {
                logicalAndDayFields = false;
              }
              this.expression = expression;
              this.dayOfWeekStartIndexZero = dayOfWeekStartIndexZero;
              this.monthStartIndexZero = monthStartIndexZero;
              this.logicalAndDayFields = logicalAndDayFields;
            }
            CronParser.prototype.parse = function() {
              var _a;
              var parsed;
              var expression = (_a = this.expression) !== null && _a !== undefined ? _a : "";
              if (expression === "@reboot") {
                parsed = ["@reboot", "", "", "", "", "", ""];
                return parsed;
              } else if (expression.startsWith("@")) {
                var special = this.parseSpecial(this.expression);
                parsed = this.extractParts(special);
              } else {
                parsed = this.extractParts(this.expression);
              }
              var writtenParts = parsed.slice();
              var writtenStartsWithStar = function(part) {
                return part[0] === "*" || part[0] === "?";
              };
              this.normalize(parsed);
              this.validate(parsed);
              var hasWildcardItem = function(part) {
                return part.indexOf(",") > -1 && part.split(",").indexOf("*") > -1;
              };
              for (var _i = 0, _b = [
                [3, 5],
                [5, 3]
              ];_i < _b.length; _i++) {
                var _c = _b[_i], part = _c[0], otherPart = _c[1];
                var coversEveryValue = parsed[part] == "*" || hasWildcardItem(parsed[part]);
                if (!this.logicalAndDayFields && coversEveryValue && !writtenStartsWithStar(writtenParts[part]) && !writtenStartsWithStar(writtenParts[otherPart])) {
                  parsed[otherPart] = "*";
                }
              }
              for (var i = 0;i < parsed.length; i++) {
                if (hasWildcardItem(parsed[i])) {
                  parsed[i] = "*";
                }
              }
              return parsed;
            };
            CronParser.prototype.parseSpecial = function(expression) {
              var specialExpressions = {
                "@yearly": "0 0 1 JAN *",
                "@annually": "0 0 1 JAN *",
                "@monthly": "0 0 1 * *",
                "@weekly": "0 0 * * SUN",
                "@daily": "0 0 * * *",
                "@midnight": "0 0 * * *",
                "@hourly": "0 * * * *"
              };
              var special = specialExpressions[expression];
              if (!special) {
                throw new Error("Unknown special expression.");
              }
              return special;
            };
            CronParser.prototype.extractParts = function(expression) {
              if (!this.expression) {
                throw new Error("cron expression is empty");
              }
              var parsed = expression.trim().split(/[ ]+/);
              for (var i = 0;i < parsed.length; i++) {
                if (parsed[i].includes(",")) {
                  var arrayElement = parsed[i].split(",").map(function(item) {
                    return item.trim();
                  }).filter(function(item) {
                    return item !== "";
                  }).map(function(item) {
                    return item.replace(/^(\d+)-(\d+)$/, function(range, from, to) {
                      return Number(from) === Number(to) ? from : range;
                    });
                  }).map(function(item) {
                    return !isNaN(Number(item)) ? Number(item) : item;
                  }).filter(function(item) {
                    return item !== null && item !== "";
                  });
                  if (arrayElement.length === 0) {
                    arrayElement.push("*");
                  }
                  if (arrayElement.indexOf("*") === -1) {
                    arrayElement.sort(function(a, b) {
                      return a !== null && b !== null ? a - b : 0;
                    });
                  }
                  parsed[i] = arrayElement.map(function(item) {
                    return item !== null ? item.toString() : "";
                  }).join(",");
                }
              }
              if (parsed.length < 5) {
                throw new Error("Expression has only ".concat(parsed.length, " part").concat(parsed.length == 1 ? "" : "s", ". At least 5 parts are required."));
              } else if (parsed.length == 5) {
                parsed.unshift("");
                parsed.push("");
              } else if (parsed.length == 6) {
                var isYearWithNoSecondsPart = /\d{4}/.test(parsed[5]) || parsed[4] == "?" || parsed[2] == "?";
                if (isYearWithNoSecondsPart) {
                  parsed.unshift("");
                } else {
                  parsed.push("");
                }
              } else if (parsed.length > 7) {
                throw new Error("Expression has ".concat(parsed.length, " parts; too many!"));
              }
              return parsed;
            };
            CronParser.prototype.normalize = function(expressionParts) {
              var _this = this;
              for (var i = 0;i < expressionParts.length; i++) {
                expressionParts[i] = expressionParts[i].toUpperCase();
              }
              expressionParts[3] = expressionParts[3].replace("?", "*");
              expressionParts[5] = expressionParts[5].replace("?", "*");
              expressionParts[2] = expressionParts[2].replace("?", "*");
              for (var _i = 0, _a = [5, 6];_i < _a.length; _i++) {
                var i = _a[_i];
                expressionParts[i] = expressionParts[i].replace(/\/0+(?=\d)/g, "/");
              }
              for (var i = 0;i <= 4; i++) {
                expressionParts[i] = expressionParts[i].replace(/(^|\D)0+(?=\d)/g, "$1");
              }
              expressionParts[5] = expressionParts[5].replace(/(^|[^#/\d])0+(?=\d)/g, "$1");
              var firstValues = {
                0: ["0"],
                1: ["0"],
                2: ["0"],
                3: ["1"],
                4: [this.monthStartIndexZero ? "0" : "1", "JAN"],
                5: [this.dayOfWeekStartIndexZero ? "0" : "1", "SUN"],
                6: ["1"]
              };
              var _loop_1 = function(i) {
                var items = expressionParts[i].split(",");
                expressionParts[i] = items.map(function(item) {
                  var _a = item.split("/"), start = _a[0], step = _a[1];
                  var startValue = start.replace(/^0+(?=\d)/, "");
                  return item == "*/1" || items.length > 1 && step == "1" && firstValues[i].indexOf(startValue) > -1 ? "*" : item;
                }).join(",");
              };
              for (var i = 0;i < expressionParts.length; i++) {
                _loop_1(i);
              }
              var firstValueSteps = { 0: "0/", 1: "0/", 2: "0/", 3: "1/", 6: "1/" };
              if (!this.monthStartIndexZero) {
                firstValueSteps[4] = "1/";
              }
              for (var _b = 0, _c = Object.keys(firstValueSteps).map(Number);_b < _c.length; _b++) {
                var index = _c[_b];
                if (expressionParts[index].indexOf(firstValueSteps[index]) == 0) {
                  expressionParts[index] = expressionParts[index].replace(firstValueSteps[index], "*/");
                }
              }
              if (this.dayOfWeekStartIndexZero) {
                expressionParts[5] = expressionParts[5].split(",").map(function(item) {
                  return item.replace(/^0-7(?=\/|$)/, "0-6");
                }).join(",");
              }
              expressionParts[5] = expressionParts[5].replace(/(^\d+)|([^#/\s\d]\d+)/g, function(t) {
                var dowDigits = t.replace(/\D/, "");
                var dowDigitsAdjusted = dowDigits;
                if (_this.dayOfWeekStartIndexZero) {
                  if (dowDigits == "7") {
                    dowDigitsAdjusted = "0";
                  }
                } else {
                  dowDigitsAdjusted = (parseInt(dowDigits) - 1).toString();
                }
                return t.replace(dowDigits, dowDigitsAdjusted);
              });
              expressionParts[5] = expressionParts[5].split(",").map(function(item) {
                return item == "L" ? "6" : item;
              }).join(",");
              var weekdayOffsetRegex = /^(?:\d{1,2}W[+-]\d{1,2}|L-\d{1,2}W)$/;
              if (expressionParts[3].indexOf("W") > -1 && (expressionParts[3].indexOf(",") > -1 || /[-+]/.test(expressionParts[3])) && !weekdayOffsetRegex.test(expressionParts[3])) {
                throw new Error("The 'W' character can be specified only when the day-of-month is a single day, not a range or list of days.");
              }
              for (var day in DAYS) {
                expressionParts[5] = expressionParts[5].replace(new RegExp(day, "gi"), DAYS[day].toString());
              }
              expressionParts[5] = expressionParts[5].split(",").filter(function(item, index, items) {
                return item === "" || items.indexOf(item) === index;
              }).join(",");
              expressionParts[4] = expressionParts[4].replace(/(^\d{1,2})|([^#/\s\d]\d{1,2})/g, function(t) {
                var monthDigits = t.replace(/\D/, "");
                var monthDigitsAdjusted = monthDigits;
                if (_this.monthStartIndexZero) {
                  monthDigitsAdjusted = (parseInt(monthDigits) + 1).toString();
                }
                return t.replace(monthDigits, monthDigitsAdjusted);
              });
              for (var month in MONTHS) {
                expressionParts[4] = expressionParts[4].replace(new RegExp(month, "gi"), MONTHS[month].toString());
              }
              for (var i = 0;i < expressionParts.length; i++) {
                expressionParts[i] = expressionParts[i].split(",").map(function(item) {
                  return item.replace(/^(\d+)-\1$/, "$1");
                }).join(",");
              }
              for (var i = 0;i < expressionParts.length; i++) {
                expressionParts[i] = expressionParts[i].split(",").filter(function(item, index, items) {
                  return item === "" || items.indexOf(item) === index;
                }).join(",");
              }
              if (expressionParts[0] == "0") {
                expressionParts[0] = "";
              }
              var minutesOrSecondsVary = /\*|\//.test(expressionParts[1]) || /\*|\//.test(expressionParts[0]);
              if (!/\*|\-|\,|\//.test(expressionParts[2]) && minutesOrSecondsVary) {
                expressionParts[2] += "-".concat(expressionParts[2]);
              }
              if (expressionParts[2].indexOf(",") > -1 && (minutesOrSecondsVary || /^\d+-\d+$/.test(expressionParts[1]))) {
                expressionParts[2] = expressionParts[2].split(",").map(function(item) {
                  return /^\d+$/.test(item) ? "".concat(item, "-").concat(item) : item;
                }).join(",");
              }
              var _loop_2 = function(i) {
                if (expressionParts[i].indexOf(",") != -1) {
                  expressionParts[i] = expressionParts[i].split(",").filter(function(str) {
                    return str !== "";
                  }).join(",") || "*";
                }
                if (expressionParts[i] == "*/1") {
                  expressionParts[i] = "*";
                }
                var stepRangeThrough = STEP_RANGE_THROUGH[i];
                if (stepRangeThrough && expressionParts[i].indexOf("/") > -1 && !/^\*|\-|\,/.test(expressionParts[i])) {
                  var parts = expressionParts[i].split("/");
                  expressionParts[i] = "".concat(parts[0], "-").concat(stepRangeThrough, "/").concat(parts[1]);
                } else if ((stepRangeThrough || i == 3) && expressionParts[i].indexOf(",") > -1) {
                  var rangeThrough_1 = stepRangeThrough || "31";
                  expressionParts[i] = expressionParts[i].split(",").map(function(item) {
                    return /^[1-9]\d*\/1$/.test(item) && parseInt(item) < parseInt(rangeThrough_1) ? item.replace("/", "-".concat(rangeThrough_1, "/")) : item;
                  }).join(",");
                }
              };
              for (var i = 0;i < expressionParts.length; i++) {
                _loop_2(i);
              }
            };
            CronParser.prototype.validate = function(parsed) {
              var standardCronPartCharacters = "0-9,\\-*/";
              this.validateOnlyExpectedCharactersFound(parsed[0], standardCronPartCharacters);
              this.validateOnlyExpectedCharactersFound(parsed[1], standardCronPartCharacters);
              this.validateOnlyExpectedCharactersFound(parsed[2], standardCronPartCharacters);
              this.validateOnlyExpectedCharactersFound(parsed[3].replace(/^(\d{1,2}W)[+-]\d{1,2}$/, "$1"), "0-9,\\-*/LW");
              this.validateOnlyExpectedCharactersFound(parsed[4], standardCronPartCharacters);
              this.validateOnlyExpectedCharactersFound(parsed[5], "0-9,\\-*/L#");
              this.validateOnlyExpectedCharactersFound(parsed[6], standardCronPartCharacters);
              this.validateAnyRanges(parsed);
            };
            CronParser.prototype.validateAnyRanges = function(parsed) {
              parsed.forEach(function(part) {
                return rangeValidator_1.default.stepRange(part);
              });
              rangeValidator_1.default.secondRange(parsed[0]);
              rangeValidator_1.default.minuteRange(parsed[1]);
              rangeValidator_1.default.hourRange(parsed[2]);
              rangeValidator_1.default.dayOfMonthRange(parsed[3]);
              rangeValidator_1.default.monthRange(parsed[4], this.monthStartIndexZero);
              rangeValidator_1.default.dayOfWeekRange(parsed[5], this.dayOfWeekStartIndexZero);
            };
            CronParser.prototype.validateOnlyExpectedCharactersFound = function(cronPart, allowedCharsExpression) {
              var invalidChars = cronPart.match(new RegExp("[^".concat(allowedCharsExpression, "]+"), "gi"));
              if (invalidChars && invalidChars.length) {
                throw new Error("Expression contains invalid values: '".concat(invalidChars.toString(), "'"));
              }
            };
            return CronParser;
          }();
          exports2.CronParser = CronParser;
        },
        8333(__unused_webpack_module, exports2, __webpack_require__) {
          var __assign = this && this.__assign || function() {
            __assign = Object.assign || function(t) {
              for (var s, i = 1, n = arguments.length;i < n; i++) {
                s = arguments[i];
                for (var p in s)
                  if (Object.prototype.hasOwnProperty.call(s, p))
                    t[p] = s[p];
              }
              return t;
            };
            return __assign.apply(this, arguments);
          };
          Object.defineProperty(exports2, "__esModule", { value: true });
          exports2.ExpressionDescriptor = undefined;
          var stringUtilities_1 = __webpack_require__(1823);
          var cronParser_1 = __webpack_require__(6949);
          var en_1 = __webpack_require__(9486);
          var english = new en_1.en;
          var ExpressionDescriptor = function() {
            function ExpressionDescriptor(expression, options) {
              this.expression = expression;
              this.options = options;
              this.expressionParts = [];
              if (!this.options.locale && ExpressionDescriptor.defaultLocale) {
                this.options.locale = ExpressionDescriptor.defaultLocale;
              }
              if (!ExpressionDescriptor.locales[this.options.locale]) {
                var fallBackLocale = Object.keys(ExpressionDescriptor.locales)[0];
                console.warn("Locale '".concat(this.options.locale, "' could not be found; falling back to '").concat(fallBackLocale, "'."));
                this.options.locale = fallBackLocale;
              }
              this.i18n = ExpressionDescriptor.locales[this.options.locale];
              if (options.use24HourTimeFormat === undefined) {
                options.use24HourTimeFormat = this.i18n.use24HourTimeFormatByDefault();
              }
            }
            Object.defineProperty(ExpressionDescriptor, "toString", { value: function(expression, _a) {
              var _b = _a === undefined ? {} : _a, _c = _b.throwExceptionOnParseError, throwExceptionOnParseError = _c === undefined ? true : _c, _d = _b.verbose, verbose = _d === undefined ? false : _d, _e = _b.dayOfWeekStartIndexZero, dayOfWeekStartIndexZero = _e === undefined ? true : _e, _f = _b.monthStartIndexZero, monthStartIndexZero = _f === undefined ? false : _f, { use24HourTimeFormat, trimHoursLeadingZero: _g } = _b, trimHoursLeadingZero = _g === undefined ? false : _g, _h = _b.locale, locale = _h === undefined ? null : _h, _j = _b.logicalAndDayFields, logicalAndDayFields = _j === undefined ? false : _j;
              var options = {
                throwExceptionOnParseError,
                verbose,
                dayOfWeekStartIndexZero,
                monthStartIndexZero,
                use24HourTimeFormat,
                trimHoursLeadingZero,
                locale,
                logicalAndDayFields
              };
              return new ExpressionDescriptor(expression, options).getFullDescription();
            } });
            ExpressionDescriptor.initialize = function(localesLoader, defaultLocale) {
              if (defaultLocale === undefined) {
                defaultLocale = "en";
              }
              ExpressionDescriptor.specialCharacters = ["/", "-", ",", "*"];
              ExpressionDescriptor.defaultLocale = defaultLocale;
              localesLoader.load(ExpressionDescriptor.locales);
            };
            ExpressionDescriptor.prototype.getFullDescription = function() {
              var _a, _b;
              var description = "";
              try {
                var parser = new cronParser_1.CronParser(this.expression, this.options.dayOfWeekStartIndexZero, this.options.monthStartIndexZero, this.options.logicalAndDayFields);
                this.expressionParts = parser.parse();
                if (this.expressionParts[0] === "@reboot") {
                  return ((_b = (_a = this.i18n).atReboot) === null || _b === undefined ? undefined : _b.call(_a)) || english.atReboot();
                }
                var timeSegment = this.getTimeOfDayDescription();
                var dayOfMonthDesc = this.getDayOfMonthDescription();
                var monthDesc = this.getMonthDescription();
                var dayOfWeekDesc = this.getDayOfWeekDescription();
                var yearDesc = this.getYearDescription();
                description += timeSegment + dayOfMonthDesc + dayOfWeekDesc + monthDesc + yearDesc;
                description = this.transformVerbosity(description, !!this.options.verbose);
                description = description.charAt(0).toLocaleUpperCase() + description.substring(1);
              } catch (ex) {
                if (!this.options.throwExceptionOnParseError) {
                  description = this.i18n.anErrorOccuredWhenGeneratingTheExpressionD();
                } else {
                  throw "".concat(ex);
                }
              }
              return description;
            };
            ExpressionDescriptor.prototype.getTimeOfDayDescription = function() {
              var secondsExpression = this.expressionParts[0];
              var minuteExpression = this.expressionParts[1];
              var hourExpression = this.expressionParts[2];
              var description = "";
              if (!stringUtilities_1.StringUtilities.containsAny(minuteExpression, ExpressionDescriptor.specialCharacters) && !stringUtilities_1.StringUtilities.containsAny(hourExpression, ExpressionDescriptor.specialCharacters) && !stringUtilities_1.StringUtilities.containsAny(secondsExpression, ExpressionDescriptor.specialCharacters)) {
                description += this.i18n.atSpace() + this.formatTime(hourExpression, minuteExpression, secondsExpression);
              } else if (!secondsExpression && minuteExpression.indexOf("-") > -1 && !(minuteExpression.indexOf(",") > -1) && !(minuteExpression.indexOf("/") > -1) && !stringUtilities_1.StringUtilities.containsAny(hourExpression, ExpressionDescriptor.specialCharacters) && parseInt(minuteExpression.split("-")[0]) <= parseInt(minuteExpression.split("-")[1])) {
                var minuteParts = minuteExpression.split("-");
                description += stringUtilities_1.StringUtilities.format(this.i18n.everyMinuteBetweenX0AndX1(), this.formatTime(hourExpression, minuteParts[0], ""), this.formatTime(hourExpression, minuteParts[1], ""));
              } else if (!secondsExpression && hourExpression.indexOf(",") > -1 && hourExpression.indexOf("-") == -1 && hourExpression.indexOf("/") == -1 && !stringUtilities_1.StringUtilities.containsAny(minuteExpression, ExpressionDescriptor.specialCharacters)) {
                var hourParts = hourExpression.split(",");
                description += this.i18n.at();
                for (var i = 0;i < hourParts.length; i++) {
                  if (description) {
                    description += " ";
                  }
                  description += this.formatTime(hourParts[i], minuteExpression, "");
                  if (i < hourParts.length - 2) {
                    description += ",";
                  }
                  if (i == hourParts.length - 2) {
                    description += this.i18n.spaceAnd();
                  }
                }
              } else {
                var secondsDescription = this.getSecondsDescription();
                var minutesDescription = this.getMinutesDescription();
                var hoursDescription = this.getHoursDescription();
                description += secondsDescription;
                if (description && minutesDescription) {
                  description += ", ";
                }
                description += minutesDescription;
                if (minutesDescription === hoursDescription) {
                  return description;
                }
                if (description && hoursDescription) {
                  description += ", ";
                }
                description += hoursDescription;
              }
              return description;
            };
            ExpressionDescriptor.prototype.getSecondsDescription = function() {
              var _this = this;
              return this.getSegmentDescription(this.expressionParts[0], {
                all: this.i18n.everySecond(),
                single: function(s) {
                  return s;
                },
                increment: function(s) {
                  return stringUtilities_1.StringUtilities.format(_this.i18n.everyX0Seconds(s), s);
                },
                range: function() {
                  return _this.i18n.secondsX0ThroughX1PastTheMinute();
                },
                format: function(s) {
                  var _a, _b;
                  return parseInt(s) < 20 ? _this.i18n.atX0SecondsPastTheMinute(s) : ((_b = (_a = _this.i18n).atX0SecondsPastTheMinuteGt20) === null || _b === undefined ? undefined : _b.call(_a, s)) || _this.i18n.atX0SecondsPastTheMinute(s);
                },
                bounds: { min: 0, max: 59 }
              });
            };
            ExpressionDescriptor.prototype.getMinutesDescription = function() {
              var _this = this;
              var secondsExpression = this.expressionParts[0];
              var minuteExpression = this.expressionParts[1];
              var hourExpression = this.expressionParts[2];
              return this.getSegmentDescription(this.expressionParts[1], {
                all: this.i18n.everyMinute(),
                single: function(s) {
                  return s;
                },
                increment: function(s) {
                  return stringUtilities_1.StringUtilities.format(_this.i18n.everyX0Minutes(s), s);
                },
                range: function() {
                  return _this.i18n.minutesX0ThroughX1PastTheHour();
                },
                format: function(s) {
                  var _a, _b, _c, _d;
                  return minuteExpression == "0" && hourExpression.indexOf("/") == -1 && secondsExpression == "" ? _this.i18n.everyHour() : s == "0" ? ((_b = (_a = _this.i18n).onTheHour) === null || _b === undefined ? undefined : _b.call(_a)) || _this.i18n.atX0MinutesPastTheHour(s) : parseInt(s) < 20 ? _this.i18n.atX0MinutesPastTheHour(s) : ((_d = (_c = _this.i18n).atX0MinutesPastTheHourGt20) === null || _d === undefined ? undefined : _d.call(_c, s)) || _this.i18n.atX0MinutesPastTheHour(s);
                },
                bounds: { min: 0, max: 59 }
              });
            };
            ExpressionDescriptor.prototype.getHoursDescription = function() {
              var _this = this;
              return this.getSegmentDescription(this.expressionParts[2], {
                all: this.i18n.everyHour(),
                single: function(s, form) {
                  return _this.formatTime(s, form === 2 && _this.expressionParts[1] !== "0" ? "59" : "0", "");
                },
                increment: function(s) {
                  return stringUtilities_1.StringUtilities.format(_this.i18n.everyX0Hours(s), s);
                },
                range: function() {
                  return _this.i18n.betweenX0AndX1();
                },
                format: function(s) {
                  return _this.i18n.atX0(s);
                },
                bounds: { min: 0, max: 23 }
              });
            };
            ExpressionDescriptor.prototype.getDayOfWeekDescription = function(dayOfWeekExpression, isFirstClause) {
              var _this = this;
              if (dayOfWeekExpression === undefined) {
                dayOfWeekExpression = this.expressionParts[5];
              }
              if (isFirstClause === undefined) {
                isFirstClause = true;
              }
              var daysOfWeekNames = this.i18n.daysOfTheWeek();
              var description = null;
              if (dayOfWeekExpression == "*") {
                description = "";
              } else {
                var dayOfWeekItems = dayOfWeekExpression.split(",");
                var describeSeparately = function(items, otherItems) {
                  var _a, _b;
                  return ((_a = _this.getDayOfWeekDescription(items.join(","), isFirstClause)) !== null && _a !== undefined ? _a : "") + "".concat(_this.i18n.spaceAnd(), " ") + ExpressionDescriptor.removeLeadingComma((_b = _this.getDayOfWeekDescription(otherItems.join(","), false)) !== null && _b !== undefined ? _b : "");
                };
                var nthOrLastItems = dayOfWeekItems.filter(function(s) {
                  return /[#L]/.test(s);
                });
                var plainItems = dayOfWeekItems.filter(function(s) {
                  return !/[#L]/.test(s);
                });
                if (plainItems.length > 0 && nthOrLastItems.some(function(s) {
                  return s.indexOf("#") > -1;
                })) {
                  return describeSeparately(plainItems, nthOrLastItems);
                }
                var lastItems = dayOfWeekItems.filter(function(s) {
                  return s.indexOf("L") > -1;
                });
                var otherItems = dayOfWeekItems.filter(function(s) {
                  return s.indexOf("L") === -1;
                });
                if (lastItems.length > 0 && otherItems.length > 0) {
                  return describeSeparately(otherItems, lastItems);
                }
                var startsWithAnd_1 = this.expressionParts[3] != "*" && !this.options.logicalAndDayFields && dayOfWeekExpression.indexOf(",") == -1;
                var stepSegments = dayOfWeekExpression.split("/");
                var hasStep_1 = stepSegments.length > 1 && parseInt(stepSegments[1]) != 1;
                var andPrefix_1 = this.getAndPrefix();
                var isListWithStep = dayOfWeekItems.length > 1 && dayOfWeekExpression.indexOf("/") > -1;
                var andWord_1 = andPrefix_1 ? ExpressionDescriptor.removeLeadingComma(andPrefix_1).trim() : "";
                var dayWithAnd_1 = ExpressionDescriptor.removeLeadingComma(this.i18n.commaAndOnX0()).replace(/^\s+/, "");
                var dropsDayAnd_1 = isListWithStep && this.expressionParts[3] != "*" && !this.options.logicalAndDayFields && !!andWord_1 && dayWithAnd_1.indexOf(andWord_1 + " ") == 0;
                var nthOrLastAndPrefix_1 = isFirstClause && this.expressionParts[3] != "*" && !this.options.logicalAndDayFields ? andPrefix_1 : null;
                var withNthOrLastAnd_1 = function(format) {
                  return nthOrLastAndPrefix_1 ? nthOrLastAndPrefix_1 + ExpressionDescriptor.removeLeadingComma(format) : format;
                };
                description = this.getSegmentDescription(dayOfWeekExpression, {
                  all: this.i18n.commaEveryDay(),
                  single: function(s, form) {
                    var exp = s;
                    if (s.indexOf("#") > -1) {
                      exp = s.substring(0, s.indexOf("#"));
                    } else if (s.indexOf("L") > -1) {
                      exp = exp.replace("L", "");
                    }
                    var parsedExp = parseInt(exp);
                    var description = _this.i18n.daysOfTheWeekInCase ? _this.i18n.daysOfTheWeekInCase(form)[parsedExp] : daysOfWeekNames[parsedExp];
                    if (s.indexOf("#") > -1) {
                      var dayOfWeekOfMonthNumber = parseInt(s.substring(s.indexOf("#") + 1));
                      var dayOfWeekNumber = s.substring(0, s.indexOf("#"));
                      var ordinal = ExpressionDescriptor.ordinals[dayOfWeekOfMonthNumber - 1];
                      description = _this.i18n[ordinal](dayOfWeekNumber) + " " + description;
                    }
                    return description;
                  },
                  increment: function(s) {
                    if (parseInt(s) == 1) {
                      return "";
                    }
                    var format = _this.i18n.commaEveryX0DaysOfTheWeek(s);
                    return stringUtilities_1.StringUtilities.format(startsWithAnd_1 && andPrefix_1 ? andPrefix_1 + ExpressionDescriptor.removeLeadingComma(format) : format, s);
                  },
                  range: function(s) {
                    var beginFrom = s.substring(0, s.indexOf("-"));
                    return startsWithAnd_1 && (!hasStep_1 || !andPrefix_1) ? _this.i18n.commaAndX0ThroughX1(beginFrom) : _this.i18n.commaX0ThroughX1(beginFrom);
                  },
                  format: function(s) {
                    var format = null;
                    if (s.indexOf("#") > -1) {
                      var dayOfWeekOfMonthNumber = s.substring(s.indexOf("#") + 1);
                      var dayOfWeek = s.substring(0, s.indexOf("#"));
                      format = withNthOrLastAnd_1(_this.i18n.commaOnThe(dayOfWeekOfMonthNumber, dayOfWeek).trim() + _this.i18n.spaceX0OfTheMonth());
                    } else if (s.indexOf("L") > -1) {
                      format = withNthOrLastAnd_1(_this.i18n.commaOnTheLastX0OfTheMonth(s.split(",")[0].replace("L", "")));
                    } else {
                      var domSpecified = _this.expressionParts[3] != "*";
                      if (!domSpecified) {
                        format = _this.i18n.commaOnlyOnX0(s);
                      } else if (_this.options.logicalAndDayFields) {
                        format = _this.i18n.commaOnlyOnX0(s);
                      } else if (dropsDayAnd_1) {
                        format = dayWithAnd_1.substring(andWord_1.length).replace(/^\s+/, "");
                      } else {
                        format = _this.i18n.commaAndOnX0();
                      }
                    }
                    return format;
                  }
                });
                var firstItem = dayOfWeekItems[0];
                if (isListWithStep && andPrefix_1 && description && this.expressionParts[3] != "*" && !this.options.logicalAndDayFields && (firstItem.indexOf("/") > -1 || firstItem.indexOf("-") > -1 || dropsDayAnd_1)) {
                  description = andPrefix_1 + ExpressionDescriptor.removeLeadingComma(description);
                }
              }
              return description;
            };
            ExpressionDescriptor.prototype.getMonthDescription = function() {
              var _this = this;
              var monthNames = this.i18n.monthsOfTheYear();
              return this.getSegmentDescription(this.expressionParts[4], {
                all: "",
                single: function(s, form) {
                  return form && _this.i18n.monthsOfTheYearInCase ? _this.i18n.monthsOfTheYearInCase(form)[parseInt(s) - 1] : monthNames[parseInt(s) - 1];
                },
                increment: function(s) {
                  return parseInt(s) == 1 ? "" : stringUtilities_1.StringUtilities.format(_this.i18n.commaEveryX0Months(s), s);
                },
                range: function() {
                  var _a, _b;
                  return ((_b = (_a = _this.i18n).commaMonthX0ThroughMonthX1) === null || _b === undefined ? undefined : _b.call(_a)) || _this.i18n.commaX0ThroughX1();
                },
                format: function(s) {
                  return _this.i18n.commaOnlyInMonthX0 ? _this.i18n.commaOnlyInMonthX0() : _this.i18n.commaOnlyInX0(s);
                }
              });
            };
            ExpressionDescriptor.prototype.getAndPrefix = function() {
              var plain = this.i18n.commaX0ThroughX1();
              var withAnd = this.i18n.commaAndX0ThroughX1();
              var body = ExpressionDescriptor.removeLeadingComma(plain);
              if (withAnd == plain || withAnd.length <= body.length || withAnd.slice(-body.length) != body) {
                return null;
              }
              return withAnd.slice(0, -body.length);
            };
            ExpressionDescriptor.removeLeadingComma = function(description) {
              return description.replace(/^[,،，、] ?/, "");
            };
            ExpressionDescriptor.hasLeadingComma = function(description) {
              return /^[,،，、]/.test(description);
            };
            ExpressionDescriptor.prototype.getDayOfMonthDescription = function(dayOfMonthExpression) {
              var _this = this;
              var _a, _b, _c, _d, _e, _f;
              if (dayOfMonthExpression === undefined) {
                dayOfMonthExpression = this.expressionParts[3];
              }
              var description = null;
              var expression = dayOfMonthExpression;
              var dayOfMonthItems = expression.split(",");
              if (dayOfMonthItems.length > 1) {
                var hasStep_2 = dayOfMonthItems.some(function(s) {
                  return s.indexOf("/") > -1;
                });
                var isLastDayOffset_1 = function(s) {
                  return s == "L" && !hasStep_2 || /^L-\d{1,2}$/.test(s);
                };
                var lastDayOffsetItems = dayOfMonthItems.filter(function(s) {
                  return isLastDayOffset_1(s);
                }).sort(function(a, b) {
                  return Number(a != "L") - Number(b != "L");
                });
                var otherItems = dayOfMonthItems.filter(function(s) {
                  return !isLastDayOffset_1(s);
                }).sort(function(a, b) {
                  return Number(a.indexOf("L") > -1) - Number(b.indexOf("L") > -1);
                });
                if (lastDayOffsetItems.length > 0) {
                  var parts = (otherItems.length > 0 ? [otherItems.join(",")] : []).concat(lastDayOffsetItems);
                  return parts.map(function(part) {
                    var _a;
                    return (_a = _this.getDayOfMonthDescription(part)) !== null && _a !== undefined ? _a : "";
                  }).filter(function(partDescription) {
                    return partDescription !== "";
                  }).map(function(partDescription, i) {
                    if (i === 0) {
                      return partDescription;
                    }
                    return "".concat(_this.i18n.spaceAnd(), " ") + ExpressionDescriptor.removeLeadingComma(partDescription);
                  }).join("");
                }
                expression = otherItems.join(",");
              }
              switch (expression) {
                case "L":
                  description = this.i18n.commaOnTheLastDayOfTheMonth();
                  break;
                case "WL":
                case "LW":
                  description = this.i18n.commaOnTheLastWeekdayOfTheMonth();
                  break;
                default:
                  var weekDayNumberMatches = expression.match(/^(?:(\d{1,2})W|W(\d{1,2}))(?:([+-])(\d{1,2}))?$/);
                  if (weekDayNumberMatches) {
                    var dayNumber = parseInt(weekDayNumberMatches[1] || weekDayNumberMatches[2]);
                    var dayString = dayNumber == 1 ? this.i18n.firstWeekday() : stringUtilities_1.StringUtilities.format(this.i18n.weekdayNearestDayX0(), dayNumber.toString());
                    var offsetDays = weekDayNumberMatches[4];
                    if (!offsetDays) {
                      description = stringUtilities_1.StringUtilities.format(this.i18n.commaOnTheX0OfTheMonth(), dayString);
                    } else if (weekDayNumberMatches[3] == "-") {
                      description = stringUtilities_1.StringUtilities.format(((_b = (_a = this.i18n).commaDaysBeforeTheX0OfTheMonth) === null || _b === undefined ? undefined : _b.call(_a, offsetDays)) || english.commaDaysBeforeTheX0OfTheMonth(offsetDays), offsetDays, dayString);
                    } else {
                      description = stringUtilities_1.StringUtilities.format(((_d = (_c = this.i18n).commaDaysAfterTheX0OfTheMonth) === null || _d === undefined ? undefined : _d.call(_c, offsetDays)) || english.commaDaysAfterTheX0OfTheMonth(offsetDays), offsetDays, dayString);
                    }
                    break;
                  } else {
                    var lastDayOffSetMatches = expression.match(/L-(\d{1,2})(W?)/);
                    if (lastDayOffSetMatches && lastDayOffSetMatches[2]) {
                      var offSetDays = lastDayOffSetMatches[1];
                      description = stringUtilities_1.StringUtilities.format(((_f = (_e = this.i18n).commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth) === null || _f === undefined ? undefined : _f.call(_e, offSetDays)) || english.commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth(offSetDays), offSetDays);
                      break;
                    } else if (lastDayOffSetMatches) {
                      var offSetDays = lastDayOffSetMatches[1];
                      description = stringUtilities_1.StringUtilities.format(this.i18n.commaDaysBeforeTheLastDayOfTheMonth(offSetDays), offSetDays);
                      break;
                    } else if (expression == "*" && this.expressionParts[5] != "*") {
                      return "";
                    } else {
                      description = this.getSegmentDescription(expression, {
                        all: this.i18n.commaEveryDay(),
                        single: function(s) {
                          return s == "L" ? _this.i18n.lastDay() : _this.i18n.dayX0 ? stringUtilities_1.StringUtilities.format(_this.i18n.dayX0(), s) : s;
                        },
                        increment: function(s) {
                          return s == "1" ? _this.i18n.commaEveryDay() : _this.i18n.commaEveryX0Days(s);
                        },
                        range: function(s) {
                          return _this.i18n.commaBetweenDayX0AndX1OfTheMonth(s);
                        },
                        listRange: function(s) {
                          var _a, _b;
                          return ((_b = (_a = _this.i18n).commaDayX0ThroughDayX1) === null || _b === undefined ? undefined : _b.call(_a)) || _this.i18n.commaX0ThroughX1(s);
                        },
                        format: function(s) {
                          return s == "L" ? _this.i18n.commaOnTheLastDayOfTheMonth() : _this.i18n.commaOnDayX0OfTheMonth(s);
                        }
                      });
                    }
                    break;
                  }
              }
              return description;
            };
            ExpressionDescriptor.prototype.getYearDescription = function() {
              var _this = this;
              return this.getSegmentDescription(this.expressionParts[6], {
                all: "",
                single: function(s) {
                  return /^\d+$/.test(s) ? new Date(parseInt(s), 1).getFullYear().toString() : s;
                },
                increment: function(s) {
                  return stringUtilities_1.StringUtilities.format(_this.i18n.commaEveryX0Years(s), s);
                },
                range: function() {
                  var _a, _b;
                  return ((_b = (_a = _this.i18n).commaYearX0ThroughYearX1) === null || _b === undefined ? undefined : _b.call(_a)) || _this.i18n.commaX0ThroughX1();
                },
                format: function(s) {
                  return _this.i18n.commaOnlyInYearX0 ? _this.i18n.commaOnlyInYearX0() : _this.i18n.commaOnlyInX0(s);
                }
              });
            };
            ExpressionDescriptor.prototype.getSegmentDescription = function(expression, describers) {
              var _this = this;
              var itemDescribers = __assign(__assign({}, describers), { bounds: undefined });
              var description = null;
              var doesExpressionContainIncrement = expression.indexOf("/") > -1;
              var doesExpressionContainRange = expression.indexOf("-") > -1;
              var doesExpressionContainMultipleValues = expression.indexOf(",") > -1;
              if (!expression) {
                description = "";
              } else if (expression === "*") {
                description = describers.all;
              } else if (!doesExpressionContainIncrement && !doesExpressionContainRange && !doesExpressionContainMultipleValues) {
                description = stringUtilities_1.StringUtilities.format(describers.format(expression), describers.single(expression));
              } else if (doesExpressionContainMultipleValues) {
                var segments = expression.split(",");
                var descriptionContent = "";
                var conjunction = this.i18n.spaceAnd();
                for (var i = 0;i < segments.length; i++) {
                  if (i > 0 && segments.length > 2) {
                    descriptionContent += ",";
                    if (i < segments.length - 1) {
                      descriptionContent += " ";
                    }
                  }
                  if (i > 0 && segments.length > 1 && (i == segments.length - 1 || segments.length == 2)) {
                    descriptionContent += conjunction == "," && segments.length > 2 ? " " : "".concat(conjunction, " ");
                  }
                  if (segments[i].indexOf("/") > -1 || segments[i].indexOf("-") > -1) {
                    var isBareRange = !doesExpressionContainIncrement && segments[i].indexOf("-") > -1 && segments[i].indexOf("/") == -1;
                    var currentDescriptionContent = this.getSegmentDescription(segments[i], isBareRange ? __assign(__assign({}, itemDescribers), { range: describers.listRange || function(s) {
                      return _this.i18n.commaX0ThroughX1(s);
                    } }) : itemDescribers);
                    if (isBareRange || i > 0) {
                      currentDescriptionContent = ExpressionDescriptor.removeLeadingComma(currentDescriptionContent);
                    }
                    descriptionContent += currentDescriptionContent;
                  } else if (!doesExpressionContainIncrement) {
                    descriptionContent += describers.single(segments[i]);
                  } else {
                    var segmentDescription = this.getSegmentDescription(segments[i], itemDescribers);
                    if (i > 0 && segmentDescription) {
                      segmentDescription = ExpressionDescriptor.removeLeadingComma(segmentDescription);
                    }
                    descriptionContent += segmentDescription;
                  }
                }
                if (!doesExpressionContainIncrement) {
                  description = stringUtilities_1.StringUtilities.format(describers.format(expression), descriptionContent);
                } else {
                  description = descriptionContent;
                }
              } else if (doesExpressionContainIncrement) {
                var segments = expression.split("/");
                description = stringUtilities_1.StringUtilities.format(describers.increment(segments[1]), segments[1]);
                if (segments[0].indexOf("-") > -1) {
                  var rangeSegmentDescription = this.generateRangeSegmentDescription(segments[0], describers);
                  if (!ExpressionDescriptor.hasLeadingComma(rangeSegmentDescription)) {
                    description += ", ";
                  }
                  description += rangeSegmentDescription;
                } else if (segments[0].indexOf("*") == -1) {
                  var rangeItemDescription = stringUtilities_1.StringUtilities.format(describers.format(segments[0]), describers.single(segments[0]));
                  rangeItemDescription = ExpressionDescriptor.removeLeadingComma(rangeItemDescription);
                  description += stringUtilities_1.StringUtilities.format(this.i18n.commaStartingX0(), rangeItemDescription);
                }
                description += this.getWrappingIncrementDescription(expression, describers);
              } else if (doesExpressionContainRange) {
                description = this.generateRangeSegmentDescription(expression, describers);
              }
              return description;
            };
            ExpressionDescriptor.prototype.getWrappingIncrementDescription = function(expression, describers) {
              var range = describers.bounds;
              if (!this.options.verbose || !range) {
                return "";
              }
              var _a = expression.split("/"), start = _a[0], stepValue = _a[1];
              var step = parseInt(stepValue);
              var length = range.max - range.min + 1;
              var coversWholeField = start === "*";
              var isUsableStep = Number.isInteger(step) && step > 1;
              var dividesEvenly = isUsableStep && length % step === 0;
              if (!coversWholeField || !isUsableStep || dividesEvenly) {
                return "";
              }
              var values = [];
              for (var value = range.min;value <= range.max; value += step) {
                values.push(value);
              }
              if (values.length < 2) {
                return "";
              }
              var valuesDescription = this.getSegmentDescription(values.join(","), __assign(__assign({}, describers), { bounds: undefined }));
              return valuesDescription ? ", ".concat(valuesDescription) : "";
            };
            ExpressionDescriptor.prototype.generateRangeSegmentDescription = function(rangeExpression, describers) {
              var rangeSegments = rangeExpression.split("-");
              return stringUtilities_1.StringUtilities.format(describers.range(rangeExpression), describers.single(rangeSegments[0], 1), describers.single(rangeSegments[1], 2));
            };
            ExpressionDescriptor.prototype.formatTime = function(hourExpression, minuteExpression, secondExpression) {
              var hour = parseInt(hourExpression);
              var minute = parseInt(minuteExpression);
              var period = "";
              var setPeriodBeforeTime = false;
              if (!this.options.use24HourTimeFormat) {
                setPeriodBeforeTime = !!(this.i18n.setPeriodBeforeTime && this.i18n.setPeriodBeforeTime());
                period = setPeriodBeforeTime ? "".concat(this.getPeriod(hour), " ") : " ".concat(this.getPeriod(hour));
                if (hour > 12) {
                  hour -= 12;
                }
                if (hour === 0) {
                  hour = 12;
                }
              }
              var second = "";
              if (secondExpression) {
                second = ":".concat(("00" + secondExpression).substring(secondExpression.length));
              }
              var hourStr = hour.toString();
              var paddedHour = ("00" + hourStr).substring(hourStr.length);
              var minuteStr = minute.toString();
              var paddedMinute = ("00" + minuteStr).substring(minuteStr.length);
              var displayHour = this.options.trimHoursLeadingZero ? hourStr : paddedHour;
              return "".concat(setPeriodBeforeTime ? period : "").concat(displayHour, ":").concat(paddedMinute).concat(second).concat(!setPeriodBeforeTime ? period : "");
            };
            ExpressionDescriptor.prototype.transformVerbosity = function(description, useVerboseFormat) {
              if (!useVerboseFormat) {
                description = description.replace(new RegExp(", ".concat(this.i18n.everyMinute(), "(?!\\s*[\\p{L}\\p{N}])"), "gu"), "");
                description = description.replace(new RegExp(", ".concat(this.i18n.everyHour(), "(?!\\s*[\\p{L}\\p{N}])"), "gu"), "");
                description = description.replace(new RegExp("".concat(this.i18n.commaEveryDay(), "(?!\\s*[\\p{L}\\p{N}])"), "gu"), "");
                description = description.replace(/\, ?$/, "");
                if (this.i18n.conciseVerbosityReplacements) {
                  for (var _i = 0, _a = Object.entries(this.i18n.conciseVerbosityReplacements());_i < _a.length; _i++) {
                    var _b = _a[_i], key = _b[0], value = _b[1];
                    description = description.replace(new RegExp(key, "g"), value);
                  }
                }
              }
              return description;
            };
            ExpressionDescriptor.prototype.getPeriod = function(hour) {
              var _a, _b, _c, _d;
              return hour >= 12 ? ((_b = (_a = this.i18n).pm) === null || _b === undefined ? undefined : _b.call(_a)) || english.pm() : ((_d = (_c = this.i18n).am) === null || _d === undefined ? undefined : _d.call(_c)) || english.am();
            };
            ExpressionDescriptor.locales = {};
            ExpressionDescriptor.ordinals = ["first", "second", "third", "fourth", "fifth"];
            return ExpressionDescriptor;
          }();
          exports2.ExpressionDescriptor = ExpressionDescriptor;
        },
        3747(__unused_webpack_module, exports2, __webpack_require__) {
          Object.defineProperty(exports2, "__esModule", { value: true });
          exports2.enLocaleLoader = undefined;
          var en_1 = __webpack_require__(9486);
          var enLocaleLoader = function() {
            function enLocaleLoader() {}
            enLocaleLoader.prototype.load = function(availableLocales) {
              availableLocales["en"] = new en_1.en;
            };
            return enLocaleLoader;
          }();
          exports2.enLocaleLoader = enLocaleLoader;
        },
        9486(__unused_webpack_module, exports2) {
          Object.defineProperty(exports2, "__esModule", { value: true });
          exports2.en = undefined;
          var isOne = function(s) {
            return Number(s) === 1;
          };
          var en = function() {
            function en() {}
            en.prototype.use24HourTimeFormatByDefault = function() {
              return false;
            };
            en.prototype.anErrorOccuredWhenGeneratingTheExpressionD = function() {
              return "An error occurred when generating the expression description. Check the cron expression syntax.";
            };
            en.prototype.everyMinute = function() {
              return "every minute";
            };
            en.prototype.everyHour = function() {
              return "every hour";
            };
            en.prototype.atSpace = function() {
              return "At ";
            };
            en.prototype.everyMinuteBetweenX0AndX1 = function() {
              return "Every minute between %s and %s";
            };
            en.prototype.at = function() {
              return "At";
            };
            en.prototype.spaceAnd = function() {
              return " and";
            };
            en.prototype.everySecond = function() {
              return "every second";
            };
            en.prototype.everyX0Seconds = function(s) {
              return isOne(s) ? "every %s second" : "every %s seconds";
            };
            en.prototype.secondsX0ThroughX1PastTheMinute = function() {
              return "seconds %s through %s past the minute";
            };
            en.prototype.atX0SecondsPastTheMinute = function(s) {
              return isOne(s) ? "at %s second past the minute" : "at %s seconds past the minute";
            };
            en.prototype.everyX0Minutes = function(s) {
              return isOne(s) ? "every %s minute" : "every %s minutes";
            };
            en.prototype.minutesX0ThroughX1PastTheHour = function() {
              return "minutes %s through %s past the hour";
            };
            en.prototype.atX0MinutesPastTheHour = function(s) {
              return isOne(s) ? "at %s minute past the hour" : "at %s minutes past the hour";
            };
            en.prototype.everyX0Hours = function(s) {
              return isOne(s) ? "every %s hour" : "every %s hours";
            };
            en.prototype.betweenX0AndX1 = function() {
              return "between %s and %s";
            };
            en.prototype.atX0 = function() {
              return "at %s";
            };
            en.prototype.commaEveryDay = function() {
              return ", every day";
            };
            en.prototype.commaEveryX0DaysOfTheWeek = function() {
              return ", every %s days of the week";
            };
            en.prototype.commaX0ThroughX1 = function() {
              return ", %s through %s";
            };
            en.prototype.commaAndX0ThroughX1 = function() {
              return ", and %s through %s";
            };
            en.prototype.first = function() {
              return "first";
            };
            en.prototype.second = function() {
              return "second";
            };
            en.prototype.third = function() {
              return "third";
            };
            en.prototype.fourth = function() {
              return "fourth";
            };
            en.prototype.fifth = function() {
              return "fifth";
            };
            en.prototype.commaOnThe = function() {
              return ", on the ";
            };
            en.prototype.spaceX0OfTheMonth = function() {
              return " %s of the month";
            };
            en.prototype.lastDay = function() {
              return "the last day";
            };
            en.prototype.commaOnTheLastX0OfTheMonth = function() {
              return ", on the last %s of the month";
            };
            en.prototype.commaOnlyOnX0 = function() {
              return ", only on %s";
            };
            en.prototype.commaAndOnX0 = function() {
              return ", and on %s";
            };
            en.prototype.commaEveryX0Months = function() {
              return ", every %s months";
            };
            en.prototype.commaOnlyInX0 = function() {
              return ", only in %s";
            };
            en.prototype.commaOnTheLastDayOfTheMonth = function() {
              return ", on the last day of the month";
            };
            en.prototype.commaOnTheLastWeekdayOfTheMonth = function() {
              return ", on the last weekday of the month";
            };
            en.prototype.commaDaysBeforeTheLastDayOfTheMonth = function(s) {
              return isOne(s) ? ", %s day before the last day of the month" : ", %s days before the last day of the month";
            };
            en.prototype.commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth = function(s) {
              return isOne(s) ? ", on the weekday nearest %s day before the last day of the month" : ", on the weekday nearest %s days before the last day of the month";
            };
            en.prototype.firstWeekday = function() {
              return "first weekday";
            };
            en.prototype.weekdayNearestDayX0 = function() {
              return "weekday nearest day %s";
            };
            en.prototype.commaOnTheX0OfTheMonth = function() {
              return ", on the %s of the month";
            };
            en.prototype.commaDaysBeforeTheX0OfTheMonth = function(s) {
              return isOne(s) ? ", %s day before the %s of the month" : ", %s days before the %s of the month";
            };
            en.prototype.commaDaysAfterTheX0OfTheMonth = function(s) {
              return isOne(s) ? ", %s day after the %s of the month" : ", %s days after the %s of the month";
            };
            en.prototype.commaEveryX0Days = function() {
              return ", every %s days in a month";
            };
            en.prototype.commaBetweenDayX0AndX1OfTheMonth = function() {
              return ", between day %s and %s of the month";
            };
            en.prototype.commaOnDayX0OfTheMonth = function() {
              return ", on day %s of the month";
            };
            en.prototype.commaEveryHour = function() {
              return ", every hour";
            };
            en.prototype.commaEveryX0Years = function(s) {
              return isOne(s) ? ", every %s year" : ", every %s years";
            };
            en.prototype.commaStartingX0 = function() {
              return ", starting %s";
            };
            en.prototype.daysOfTheWeek = function() {
              return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            };
            en.prototype.monthsOfTheYear = function() {
              return [
                "January",
                "February",
                "March",
                "April",
                "May",
                "June",
                "July",
                "August",
                "September",
                "October",
                "November",
                "December"
              ];
            };
            en.prototype.am = function() {
              return "AM";
            };
            en.prototype.pm = function() {
              return "PM";
            };
            en.prototype.atReboot = function() {
              return "Run once, at startup";
            };
            en.prototype.onTheHour = function() {
              return "on the hour";
            };
            return en;
          }();
          exports2.en = en;
        },
        9515(__unused_webpack_module, exports2) {
          Object.defineProperty(exports2, "__esModule", { value: true });
          function assert(value, message) {
            if (!value) {
              throw new Error(message);
            }
          }
          function rangeValues(part) {
            var values = [];
            if (!isNaN(parseInt(part, 10))) {
              values.push(parseInt(part, 10));
              var range = part.match(/^\d+-(-?\d+)/);
              if (range) {
                values.push(parseInt(range[1], 10));
              }
            }
            return values;
          }
          function assertInRange(parse, min, max, message) {
            for (var _i = 0, _a = parse.split(",");_i < _a.length; _i++) {
              var part = _a[_i];
              for (var _b = 0, _c = rangeValues(part);_b < _c.length; _b++) {
                var value = _c[_b];
                assert(value >= min && value <= max, message);
              }
            }
          }
          var RangeValidator = function() {
            function RangeValidator() {}
            RangeValidator.stepRange = function(parse) {
              for (var _i = 0, _a = parse.split(",");_i < _a.length; _i++) {
                var part = _a[_i];
                var step = part.split("/")[1];
                assert(step === undefined || !/^0+$/.test(step), "step value must be greater than 0");
              }
            };
            RangeValidator.secondRange = function(parse) {
              assertInRange(parse, 0, 59, "seconds part must be >= 0 and <= 59");
            };
            RangeValidator.minuteRange = function(parse) {
              assertInRange(parse, 0, 59, "minutes part must be >= 0 and <= 59");
            };
            RangeValidator.hourRange = function(parse) {
              assertInRange(parse, 0, 23, "hours part must be >= 0 and <= 23");
            };
            RangeValidator.dayOfMonthRange = function(parse) {
              for (var _i = 0, _a = parse.match(/L-\d+/g) || [];_i < _a.length; _i++) {
                var lastDayOffset = _a[_i];
                assert(parseInt(lastDayOffset.substring(2), 10) <= 30, "DOM last day offset must be >= 0 and <= 30");
              }
              assertInRange(parse, 1, 31, "DOM part must be >= 1 and <= 31");
            };
            RangeValidator.monthRange = function(parse, monthStartIndexZero) {
              assertInRange(parse, 1, 12, monthStartIndexZero ? "month part must be >= 0 and <= 11" : "month part must be >= 1 and <= 12");
            };
            RangeValidator.dayOfWeekRange = function(parse, dayOfWeekStartIndexZero) {
              for (var _i = 0, _a = parse.split(",");_i < _a.length; _i++) {
                var part = _a[_i];
                if (part.indexOf("#") > -1) {
                  var nthString = part.substring(part.indexOf("#") + 1);
                  assert(/^[1-5]$/.test(nthString), "DOW nth weekday must be >= 1 and <= 5");
                }
              }
              assertInRange(parse, 0, 6, dayOfWeekStartIndexZero ? "DOW part must be >= 0 and <= 6" : "DOW part must be >= 1 and <= 7");
            };
            return RangeValidator;
          }();
          exports2["default"] = RangeValidator;
        },
        1823(__unused_webpack_module, exports2) {
          Object.defineProperty(exports2, "__esModule", { value: true });
          exports2.StringUtilities = undefined;
          var StringUtilities = function() {
            function StringUtilities() {}
            StringUtilities.format = function(template) {
              var values = [];
              for (var _i = 1;_i < arguments.length; _i++) {
                values[_i - 1] = arguments[_i];
              }
              return template.replace(/%s/g, function(substring) {
                var args = [];
                for (var _i = 1;_i < arguments.length; _i++) {
                  args[_i - 1] = arguments[_i];
                }
                return values.shift();
              });
            };
            StringUtilities.containsAny = function(text, searchStrings) {
              return searchStrings.some(function(c) {
                return text.indexOf(c) > -1;
              });
            };
            return StringUtilities;
          }();
          exports2.StringUtilities = StringUtilities;
        }
      };
      var __webpack_module_cache__ = {};
      function __webpack_require__(moduleId) {
        var cachedModule = __webpack_module_cache__[moduleId];
        if (cachedModule !== undefined) {
          return cachedModule.exports;
        }
        var module2 = __webpack_module_cache__[moduleId] = {
          exports: {}
        };
        __webpack_modules__[moduleId].call(module2.exports, module2, module2.exports, __webpack_require__);
        return module2.exports;
      }
      var __webpack_exports__ = {};
      (() => {
        var exports2 = __webpack_exports__;
        Object.defineProperty(exports2, "__esModule", { value: true });
        var expressionDescriptor_1 = __webpack_require__(8333);
        var enLocaleLoader_1 = __webpack_require__(3747);
        expressionDescriptor_1.ExpressionDescriptor.initialize(new enLocaleLoader_1.enLocaleLoader);
        exports2["default"] = expressionDescriptor_1.ExpressionDescriptor;
        var cronstrue_toString = expressionDescriptor_1.ExpressionDescriptor.toString;
        Object.defineProperty(exports2, "toString", { value: cronstrue_toString, enumerable: true });
      })();
      return __webpack_exports__;
    })();
  });
});

// packages/state/src/panel-file.ts
var listTabOf = (file) => {
  if (file.issue)
    return "issues";
  if (file.pull)
    return "prs";
  if (file.project)
    return "library";
  return null;
};
var sameFile = (a, b) => {
  if (a === null || b === null)
    return false;
  if (a.issue || b.issue)
    return a.issue?.environmentId === b.issue?.environmentId && a.issue?.issueId === b.issue?.issueId;
  return a.path === b.path && a.on === b.on;
};
var fileName = (path) => path.split("/").pop() || path;

// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var sameSession = (a, b) => a.environmentId === b.environmentId && a.sessionId === b.sessionId;
var NOT_CONNECTED = "Not connected to vibest";
var LAYOUT_TOO_OLD = "This layout is too old";
var VIBEST_TOO_OLD = "Vibest is too old";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, LAYOUT_TOO_OLD, VIBEST_TOO_OLD, REFUSED]);
var starterOf = ({ session, parent, parentEnvironmentId }) => parent === null ? null : { environmentId: parentEnvironmentId ?? session.environmentId, sessionId: parent };
var runningInHc = (s) => s.session.terminal?.runtime === "hc";
var sharesName = (environments, { environmentId, name }) => environments.some((each) => each.environmentId !== environmentId && each.name === name);
var inHc = (environment) => environment.here?.find((item) => item.runtime === "hc");
var hcMachine = (environment) => inHc(environment)?.as;
var environmentPlace = (state, environmentId) => {
  if (environmentId === state.localEnvironmentId)
    return { environmentId, label: null, machine: null };
  const environment = state.environments.find((each) => each.environmentId === environmentId);
  if (!environment)
    return { environmentId, label: environmentId, machine: undefined };
  return {
    environmentId,
    label: sharesName(state.environments, environment) ? `${environment.name} (${environmentId})` : environment.name,
    machine: inHc(environment)?.visible === true ? hcMachine(environment) : undefined
  };
};

// packages/state/src/start.ts
var shortPath = (directory, home) => home !== "" && (directory === home || directory.startsWith(`${home}/`)) ? `~${directory.slice(home.length)}` : directory;
var nextMenuHover = (ids, current, direction) => {
  if (ids.length === 0)
    return null;
  const index = current === null ? -1 : ids.indexOf(current);
  if (index === -1)
    return direction === "down" ? ids[0] ?? null : ids.at(-1) ?? null;
  const next = (index + (direction === "down" ? 1 : ids.length - 1)) % ids.length;
  return ids[next] ?? null;
};

// packages/state/src/project-card.ts
var folderEnd = (folder) => {
  const parts = folder.split("/").filter((part) => part !== "");
  return parts.length <= 2 ? folder : `…/${parts.slice(-2).join("/")}`;
};

// packages/state/src/project-groups.ts
var physicalKey = (p) => `environment:${p.environmentId}:${p.project.directory}`;
var groupKey = (p) => {
  const identities = p.project.repositories.flatMap((r) => r.identity === null ? [] : [r.identity]);
  if (identities.length === 0 || identities.length < p.project.repositories.length)
    return physicalKey(p);
  return [...new Set(identities)].sort().join("+");
};
var lastSegment = (path) => path.split("/").filter(Boolean).at(-1) ?? path;
var singleIdentity = (key, p) => {
  const single = p.project.repositories.length === 1 ? p.project.repositories[0]?.identity ?? null : null;
  return single === key ? single : null;
};
var nameOf = (key, p) => {
  const single = singleIdentity(key, p);
  const folder = lastSegment(p.project.directory);
  if (!single)
    return folder;
  const name = lastSegment(single);
  return folder.toLowerCase() === name.toLowerCase() ? folder : name;
};
var ownerAndName = (identity) => identity.split("/").filter(Boolean).slice(-2).join("/");
var sharesMachine = (a, b) => a.members.some((m) => b.members.some((other) => other.environmentId === m.environmentId));
var distinct = (groups) => {
  const named = new Map;
  for (const g of groups)
    named.set(g.name, [...named.get(g.name) ?? [], g]);
  return groups.map((g) => {
    const others = named.get(g.name).filter((other) => other !== g);
    const near = others.some((other) => sharesMachine(g, other));
    const far = others.some((other) => !sharesMachine(g, other));
    const { project, label: machine } = g.members[0];
    const identity = singleIdentity(g.key, project);
    const name = near && identity ? ownerAndName(identity) : g.name;
    const label = near && !identity ? folderEnd(project.project.directory) : name;
    return { ...g, name, label, machine: far ? machine : null };
  });
};
var sessionOrder = (a, b) => Number(b.local) - Number(a.local) || a.session.environmentId.localeCompare(b.session.environmentId);
var recent = (a, b) => (b.session.activeAt ?? 0) - (a.session.activeAt ?? 0);
var shown = (s) => s.address === null ? 0 : 1;
var mainSession = (sessions) => sessions.filter((s) => s.parent === null).sort((a, b) => shown(b) - shown(a) || sessionOrder(a, b) || recent(a, b))[0] ?? null;
var byCreation = (a, b) => a.session.createdAt - b.session.createdAt || a.session.sessionId.localeCompare(b.session.sessionId);
var withRemoteHelpers = (state) => {
  const groupOf = new Map(state.projects.map((p) => [`${p.environmentId}:${p.project.projectId}`, groupKey(p)]));
  const groupOfSession = ({ session }) => groupOf.get(`${session.environmentId}:${session.projectId}`);
  const listed = new Map(state.sessions.map((s) => [sessionKey(s.session), s]));
  return {
    ...state,
    sessions: state.sessions.map((s) => {
      const by = s.session.remoteParent;
      const starter = by && listed.get(sessionKey(by));
      return starter && groupOfSession(starter) === groupOfSession(s) ? { ...s, parent: by.sessionId, parentEnvironmentId: by.environmentId } : s;
    })
  };
};
var projectGroups = (state) => {
  const listed = new Set(state.sessions.map((s) => sessionKey(s.session)));
  const startedByListed = (s) => {
    const starter = starterOf(s);
    return starter !== null && listed.has(sessionKey(starter));
  };
  const sessionsOf = new Map;
  for (const s of state.sessions) {
    const key = `${s.session.environmentId}:${s.session.projectId}`;
    const list = sessionsOf.get(key);
    if (list)
      list.push(s);
    else
      sessionsOf.set(key, [s]);
  }
  const groups = new Map;
  for (const project of state.projects) {
    const key = groupKey(project);
    const group = groups.get(key) ?? { members: [], sessions: [] };
    group.members.push({ ...environmentPlace(state, project.environmentId), project });
    group.sessions.push(...sessionsOf.get(`${project.environmentId}:${project.project.projectId}`) ?? []);
    groups.set(key, group);
  }
  return distinct([...groups].map(([key, { members, sessions }]) => {
    const sorted = members.sort((a, b) => Number(b.environmentId === state.localEnvironmentId) - Number(a.environmentId === state.localEnvironmentId) || a.environmentId.localeCompare(b.environmentId));
    const name = nameOf(key, sorted[0].project);
    return {
      key,
      label: name,
      name,
      machine: null,
      members: sorted,
      tops: sessions.filter((s) => !startedByListed(s)).sort(byCreation),
      sessions: sessions.sort(recent)
    };
  }));
};
var activeProjectMember = (group, selectedSession, fallbackEnvironmentId) => {
  if (!group || group.members.length === 0)
    return null;
  if (selectedSession) {
    const matched = group.members.find((m) => m.environmentId === selectedSession.session.environmentId && m.project.project.projectId === selectedSession.session.projectId);
    if (matched)
      return matched;
  }
  if (fallbackEnvironmentId) {
    const matched = group.members.find((m) => m.environmentId === fallbackEnvironmentId);
    if (matched)
      return matched;
  }
  return group.members[0] ?? null;
};
var hasRepositories = (member) => member === null || member.project.project.repositories.length > 0;

// packages/state/src/worktrees.ts
var trimmed = (path) => path.length > 1 ? path.replace(/\/+$/, "") : path;

// packages/state/src/folder-chooser-paths.ts
var allSlashes = (value) => value.length > 0 && /^\/+$/.test(value);
var normalizePath = (path) => {
  const clean = trimmed(path);
  return clean === "" || allSlashes(clean) ? "/" : clean;
};
var baseName = (path) => {
  const clean = trimmed(path);
  return clean === "" || allSlashes(clean) ? "/" : fileName(clean);
};
var parentDir = (path) => {
  const clean = trimmed(path);
  const at = clean.lastIndexOf("/");
  return at <= 0 ? "/" : clean.slice(0, at);
};
var joinPath = (dir, name) => {
  const leaf = name.replace(/^\/+/, "");
  const clean = trimmed(dir);
  return clean === "" || allSlashes(clean) ? `/${leaf}` : `${clean}/${leaf}`;
};
var displayPath = (path, home) => shortPath(path, home ? trimmed(home) : "");
var fieldPrefix = (dir, home) => dir === "/" ? "/" : `${displayPath(dir, home)}/`;
var isForbiddenRoot = (path, home) => {
  const norm = normalizePath(path);
  return norm === "/" || home !== null && home !== undefined && home !== "" && norm === normalizePath(home);
};
var VALID_SCP = /^[A-Za-z0-9._-]+$/;
var isGitUrl = (text) => {
  const t = text.trim();
  for (const scheme of ["https://", "http://", "ssh://", "git://"]) {
    if (t.startsWith(scheme)) {
      const rest = t.slice(scheme.length);
      const slash = rest.indexOf("/");
      if (slash <= 0)
        return false;
      const host = rest.slice(0, slash);
      const path = rest.slice(slash + 1);
      return host.length > 0 && !/\s/.test(host) && path.length > 0 && !/\s/.test(path);
    }
  }
  const colon = t.indexOf(":");
  if (colon > 0) {
    const userHost = t.slice(0, colon);
    const path = t.slice(colon + 1);
    const at = userHost.indexOf("@");
    if (at > 0 && path.length > 0 && !/\s/.test(path)) {
      const user = userHost.slice(0, at);
      const host = userHost.slice(at + 1);
      return VALID_SCP.test(user) && VALID_SCP.test(host);
    }
  }
  return false;
};
var repoNameFromUrl = (text) => {
  const t = text.trim();
  if (!isGitUrl(t))
    return null;
  const noSlash = t.replace(/\/+$/, "");
  const noGit = noSlash.endsWith(".git") ? noSlash.slice(0, -4) : noSlash;
  const split = Math.max(noGit.lastIndexOf("/"), noGit.lastIndexOf(":"));
  const name = split >= 0 ? noGit.slice(split + 1) : noGit;
  return name === "" || name === "." || name === ".." ? null : name;
};
var cloneErrorLine = (raw, url) => {
  const trimmedRaw = raw.trim();
  const noStream = trimmedRaw.startsWith("event stream failed: ") ? trimmedRaw.slice(21) : trimmedRaw;
  const prefix = `git clone ${url.trim()}: `;
  const without = noStream.startsWith(prefix) ? noStream.slice(prefix.length) : noStream;
  const lines = without.split(`
`).map((line) => line.trim());
  for (let i = lines.length - 1;i >= 0; i--) {
    if (lines[i] !== "")
      return lines[i];
  }
  return "Clone failed";
};
var rootPrefix = (path, home) => {
  if (!home)
    return "d:";
  const clean = home.replace(/\/+$/, "");
  return path === clean || path.startsWith(`${clean}/`) ? "h:" : "d:";
};
var treeKey = (path, home) => {
  const norm = normalizePath(path);
  return `${rootPrefix(norm, home)}${norm}`;
};
var rowPath = (key) => key.length >= 2 ? key.slice(2) : key;
var rowRoot = (key) => key.length >= 2 ? key.slice(0, 2) : "d:";
var ancestorDirs = (dir, home) => {
  const norm = normalizePath(dir);
  const start = rootPrefix(norm, home) === "h:" && home ? normalizePath(home) : "/";
  const out = [start];
  const rest = start === "/" ? norm.replace(/^\/+/, "") : norm.startsWith(start) ? norm.slice(start.length).replace(/^\/+/, "") : "";
  let cur = start;
  for (const seg of rest.split("/")) {
    if (!seg)
      continue;
    cur = joinPath(cur, seg);
    out.push(cur);
  }
  return out;
};
var projectParents = (projectDirs) => {
  const seen = new Set;
  const out = [];
  for (const dir of projectDirs) {
    const parent = parentDir(dir);
    if (!seen.has(parent)) {
      seen.add(parent);
      out.push(parent);
    }
  }
  return out;
};

// packages/state/src/folder-chooser-types.ts
var hereLabel = (isMac) => isMac ? "This Mac" : "This computer";
var hereWithin = (isMac) => isMac ? "this Mac" : "this computer";
var offlineReason = (status) => {
  switch (status) {
    case "connected":
      return null;
    case "connecting":
      return "Connecting…";
    case "needs_login":
      return "Needs a login";
    case "needs_upgrade":
      return "Runs another vibest version";
    default:
      return "Cannot be reached";
  }
};
var chooserHosts = (state, isMac) => {
  const out = [];
  if (state.localEnvironmentId !== null) {
    out.push({
      environmentId: state.localEnvironmentId,
      label: hereLabel(isMac),
      isLocal: true,
      iconMachine: null,
      offline: null
    });
  }
  for (const env of state.environments) {
    if (env.environmentId === state.localEnvironmentId)
      continue;
    const offline = offlineReason(env.status);
    out.push({
      environmentId: env.environmentId,
      label: env.name,
      isLocal: false,
      iconMachine: env.environmentId,
      offline
    });
  }
  return out;
};
var isHostConnected = (state, environmentId) => {
  if (state.localEnvironmentId === environmentId)
    return true;
  const found = state.environments.find((env) => env.environmentId === environmentId);
  return found !== undefined && found.status === "connected";
};
var isLeafAction = (row) => row.kind === "likely" || row.kind === "clone_dest" || row.mark !== "none";
var listRows = (listed) => {
  if (listed.kind === "find")
    return [...listed.matches];
  const treeRows = [];
  for (const line of listed.tree) {
    if (line.kind === "row")
      treeRows.push(line.row);
  }
  return listed.kind === "dir" ? treeRows : [...listed.near, ...treeRows];
};
var findListRow = (listed, key) => {
  for (const row of listed.near) {
    if (row.key === key)
      return row;
  }
  for (const row of listed.matches) {
    if (row.key === key)
      return row;
  }
  for (const line of listed.tree) {
    if (line.kind === "row" && line.row.key === key)
      return line.row;
  }
  return null;
};
var emptyCache = () => ({
  userHome: null,
  dirs: new Map,
  open: new Set,
  dots: new Set,
  suggestions: { kind: "loading" },
  tooOld: null,
  initialized: false
});
var dedupKeepOrder = (items) => {
  const seen = new Set;
  const out = [];
  for (const item of items) {
    if (!seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
};
var visibleEntries = (cache, path) => {
  const norm = normalizePath(path);
  const dir = cache.dirs.get(norm);
  if (dir?.kind !== "loaded")
    return [];
  if (cache.dots.has(norm))
    return dir.entries;
  return dir.entries.filter((entry) => !entry.name.startsWith("."));
};
var openAncestors = (cache, target, home) => {
  const norm = normalizePath(target);
  const prefix = rootPrefix(norm, home);
  const fetch = [];
  for (const ancestor of ancestorDirs(norm, home)) {
    cache.open.add(`${prefix}${ancestor}`);
    if (!cache.dirs.has(ancestor)) {
      cache.dirs.set(ancestor, { kind: "loading", slow: false });
      fetch.push(ancestor);
    }
  }
  return fetch;
};
var requestDir = (cache, dir) => {
  if (cache.dirs.has(dir))
    return [];
  cache.dirs.set(dir, { kind: "loading", slow: false });
  return [dir];
};
var EMPTY_SEGMENTS = [];
var splitSegments = (tail) => {
  if (tail === "")
    return { segments: EMPTY_SEGMENTS, rest: "" };
  const at = tail.lastIndexOf("/");
  if (at < 0)
    return { segments: EMPTY_SEGMENTS, rest: tail };
  return {
    segments: tail.slice(0, at).split("/").filter(Boolean),
    rest: tail.slice(at + 1)
  };
};
var parseTypedPath = (text, home, isMac) => {
  const normHome = normalizePath(home);
  const t = text.trim();
  if (t === "~")
    return { prefix: "h:", start: normHome, segments: [], rest: "" };
  if (t.startsWith("~/"))
    return { prefix: "h:", start: normHome, ...splitSegments(t.slice(2)) };
  const matchesHome = normHome !== "/" && t.length >= normHome.length && (t.startsWith(normHome) || isMac && t.slice(0, normHome.length).toLowerCase() === normHome.toLowerCase()) && (t.length === normHome.length || t[normHome.length] === "/");
  if (matchesHome) {
    const after = t.slice(normHome.length).replace(/^\/+/, "");
    return { prefix: "h:", start: normHome, ...splitSegments(after) };
  }
  return { prefix: "d:", start: "/", ...splitSegments(t.replace(/^\/+/, "")) };
};
var findEntry = (entries, seg) => entries.find((entry) => entry.name === seg) ?? entries.find((entry) => entry.name.toLowerCase() === seg.toLowerCase());
var resolveCanonicalDir = (cache, start, segments, projects) => {
  let at = start;
  for (const seg of segments) {
    const state = cache.dirs.get(at);
    if (state?.kind !== "loaded")
      return null;
    const entry = findEntry(state.entries, seg);
    if (!entry)
      return null;
    at = joinPath(at, entry.name);
    if (entry.repository || projects.has(at))
      return null;
  }
  return at;
};
var walkTree = (cache, prefix, path, depth, projects, out) => {
  const norm = normalizePath(path);
  const dir = cache.dirs.get(norm);
  if (!dir || dir.kind === "loading" && !dir.slow)
    return;
  if (dir.kind === "loading") {
    out.push({ kind: "note", key: `n:${prefix}${norm}`, depth, note: { kind: "reading" } });
    return;
  }
  if (dir.kind === "unreadable") {
    out.push({ kind: "note", key: `n:${prefix}${norm}`, depth, note: { kind: "unreadable" } });
    return;
  }
  if (dir.kind === "not_found") {
    out.push({
      kind: "note",
      key: `n:${prefix}${norm}`,
      depth,
      note: { kind: "error", message: "Folder not found." }
    });
    return;
  }
  if (dir.kind === "failed") {
    out.push({
      kind: "note",
      key: `n:${prefix}${norm}`,
      depth,
      note: { kind: "error", message: dir.message }
    });
    return;
  }
  const entries = visibleEntries(cache, norm);
  if (entries.length === 0) {
    out.push({ kind: "note", key: `n:${prefix}${norm}`, depth, note: { kind: "empty" } });
    return;
  }
  for (const entry of entries) {
    const full = joinPath(norm, entry.name);
    const isProj = projects.has(full);
    const mark = isProj ? "project" : entry.repository ? "repository" : "none";
    const leaf = mark !== "none";
    const key = `${prefix}${full}`;
    const open = !leaf && cache.open.has(key);
    out.push({
      kind: "row",
      row: {
        key,
        path: full,
        name: entry.name,
        sub: null,
        kind: "tree",
        depth,
        expanded: leaf ? null : open,
        mark
      }
    });
    if (open)
      walkTree(cache, prefix, full, depth + 1, projects, out);
  }
};

// packages/state/src/folder-chooser.ts
var SINGLE_CHILD_LIMIT = 20;
var MAX_LIKELY = 4;
var MAX_DESTS = 3;
var repoCountNote = (repoCount) => {
  if (repoCount === 0)
    return null;
  if (repoCount === 1)
    return "The Git repository in it becomes one project.";
  return `The ${repoCount} Git repositories in it become one project.`;
};

class ChooserState {
  isMac;
  hostId = "";
  hostLabel = "";
  isLocal = false;
  forceUrl = false;
  mark = null;
  say = null;
  followSingle = null;
  caches = new Map;
  constructor(isMac = false) {
    this.isMac = isMac;
  }
  cacheOf(hostId) {
    let entry = this.caches.get(hostId);
    if (!entry) {
      entry = emptyCache();
      this.caches.set(hostId, entry);
    }
    return entry;
  }
  kind(text) {
    const t = text.trim();
    if (this.forceUrl || isGitUrl(text))
      return "url";
    if (t === "~" || t.startsWith("~/") || t.startsWith("/"))
      return "dir";
    if (t !== "")
      return "find";
    return "pick";
  }
  cache() {
    return this.caches.get(this.hostId) ?? null;
  }
  home() {
    return this.cache()?.userHome ?? null;
  }
  there() {
    return this.isLocal ? hereWithin(this.isMac) : this.hostLabel;
  }
  isLocalMac() {
    return this.isLocal && this.isMac;
  }
  browseUnsupported() {
    return this.cache()?.tooOld ?? null;
  }
  browseUnsupportedNote() {
    const tooOld = this.browseUnsupported();
    if (tooOld === null)
      return null;
    const machine = tooOld === "here" ? hereWithin(this.isMac) : this.there();
    return `Update Vibest on ${machine} to browse its folders.`;
  }
  onBrowseUnsupported(hostId, older, localHome) {
    const entry = this.cacheOf(hostId);
    entry.tooOld = older;
    entry.suggestions = { kind: "unsupported" };
    entry.initialized = true;
    if (entry.userHome === null && localHome && localHome !== "")
      entry.userHome = normalizePath(localHome);
  }
  pathAction(path, mark) {
    const name = baseName(path);
    if (isForbiddenRoot(path, this.home())) {
      return {
        path,
        target: null,
        verb: "Add",
        name,
        primary: true,
        enterActs: false,
        note: "It cannot be a project: it holds all your other folders.",
        refused: true
      };
    }
    if (mark === "project") {
      return {
        path,
        target: { kind: "dir", path },
        verb: "Open",
        name,
        primary: true,
        enterActs: true,
        note: "Already a project.",
        refused: false
      };
    }
    if (mark === "repository") {
      return {
        path,
        target: { kind: "dir", path },
        verb: "Add",
        name,
        primary: true,
        enterActs: true,
        note: null,
        refused: false
      };
    }
    return null;
  }
  directAction(text, kind, projects) {
    const t = text.trim();
    if (kind === "url") {
      const name = repoNameFromUrl(t);
      if (name === null)
        return null;
      return {
        path: "",
        target: { kind: "default_clone" },
        verb: "Clone",
        name,
        primary: true,
        enterActs: true,
        note: null,
        refused: false
      };
    }
    if (kind !== "dir")
      return null;
    const home = this.home();
    const resolved = t === "~" ? home === null ? null : normalizePath(home) : t.startsWith("~/") ? home === null ? null : t.length === 2 ? normalizePath(home) : normalizePath(joinPath(home, t.slice(2))) : normalizePath(t);
    if (resolved === null) {
      return {
        path: t,
        target: null,
        verb: "Add",
        name: baseName(t),
        primary: true,
        enterActs: false,
        note: `Enter the full path on ${this.there()}, starting with /.`,
        refused: true
      };
    }
    return this.pathAction(resolved, projects.has(resolved) ? "project" : "repository");
  }
  beginHost(host, lastProjectDir) {
    this.hostId = host.environmentId;
    this.hostLabel = host.label;
    this.isLocal = host.isLocal;
    this.say = null;
    this.mark = null;
    this.followSingle = null;
    const entry = this.cacheOf(host.environmentId);
    if (entry.tooOld !== null)
      return { suggestions: false, home: false, dirs: [] };
    const suggestions = entry.suggestions.kind === "loading" && !entry.initialized;
    if (entry.userHome === null)
      return { suggestions, home: true, dirs: [] };
    let dirs = [];
    if (!entry.initialized) {
      entry.initialized = true;
      const opensAt = lastProjectDir ? parentDir(lastProjectDir) : entry.userHome ?? "/";
      dirs = openAncestors(entry, opensAt, entry.userHome);
    }
    return { suggestions, home: false, dirs };
  }
  onHomeLoaded(hostId, page, lastProjectDir, projects, text) {
    const homeNorm = normalizePath(page.userHome);
    const dirNorm = normalizePath(page.directory);
    const entry = this.cacheOf(hostId);
    entry.tooOld = null;
    entry.userHome = homeNorm;
    entry.dirs.set(dirNorm, { kind: "loaded", entries: page.data });
    const fetch = [];
    if (!entry.initialized) {
      entry.initialized = true;
      const opensAt = lastProjectDir ? parentDir(lastProjectDir) : homeNorm;
      fetch.push(...openAncestors(entry, opensAt, homeNorm));
    }
    if (hostId === this.hostId && this.kind(text) === "dir") {
      fetch.push(...this.resolveTypedPath(text, projects));
    }
    return dedupKeepOrder(fetch);
  }
  onDirLoaded(hostId, dir, state, projects, text) {
    const dirNorm = normalizePath(dir);
    const entry = this.cacheOf(hostId);
    entry.dirs.set(dirNorm, state);
    if (hostId !== this.hostId)
      return [];
    const fetch = [];
    if (this.followSingle && rowPath(this.followSingle.key) === dirNorm) {
      const { key, remaining } = this.followSingle;
      this.followSingle = null;
      fetch.push(...this.continueSingleChild(key, remaining, projects));
    }
    if (this.kind(text) === "dir")
      fetch.push(...this.resolveTypedPath(text, projects));
    return dedupKeepOrder(fetch);
  }
  markLoadingSlow(hostId, dir) {
    const dirNorm = normalizePath(dir);
    const entry = this.caches.get(hostId);
    const state = entry?.dirs.get(dirNorm);
    if (state?.kind === "loading" && !state.slow) {
      entry.dirs.set(dirNorm, { kind: "loading", slow: true });
      return true;
    }
    return false;
  }
  onSuggestions(hostId, state) {
    this.cacheOf(hostId).suggestions = state;
  }
  toggleTreeRow(key, projects) {
    const cache = this.caches.get(this.hostId);
    if (!cache)
      return [];
    if (cache.open.delete(key)) {
      if (this.followSingle && (this.followSingle.key === key || this.followSingle.key.startsWith(`${key}/`))) {
        this.followSingle = null;
      }
      return [];
    }
    return this.openTreeRow(key, projects);
  }
  openTreeRow(key, projects) {
    const cache = this.caches.get(this.hostId);
    if (!cache)
      return [];
    cache.open.add(key);
    this.followSingle = null;
    return this.continueSingleChild(key, SINGLE_CHILD_LIMIT, projects);
  }
  closeTreeRow(key) {
    this.caches.get(this.hostId)?.open.delete(key);
    if (this.followSingle && (this.followSingle.key === key || this.followSingle.key.startsWith(`${key}/`))) {
      this.followSingle = null;
    }
  }
  continueSingleChild(startKey, startRemaining, projects) {
    const prefix = rowRoot(startKey);
    let key = startKey;
    let remaining = startRemaining;
    for (;; ) {
      const path = normalizePath(rowPath(key));
      const cache = this.caches.get(this.hostId);
      if (!cache || !cache.open.has(key))
        return [];
      const state = cache.dirs.get(path);
      if (!state) {
        cache.dirs.set(path, { kind: "loading", slow: false });
        if (remaining > 0)
          this.followSingle = { key, remaining };
        return [path];
      }
      if (state.kind === "loading") {
        if (remaining > 0)
          this.followSingle = { key, remaining };
        return [];
      }
      if (state.kind !== "loaded" || remaining === 0)
        return [];
      const visible = visibleEntries(cache, path);
      if (visible.length !== 1)
        return [];
      const only = visible[0];
      const childPath = joinPath(path, only.name);
      if (only.repository || projects.has(childPath))
        return [];
      const childKey = `${prefix}${childPath}`;
      if (cache.open.has(childKey))
        return [];
      cache.open.add(childKey);
      remaining -= 1;
      key = childKey;
    }
  }
  onTextChanged(text, projects, parents) {
    this.say = null;
    this.mark = null;
    this.followSingle = null;
    const kind = this.kind(text);
    if (kind === "pick")
      return [];
    if (kind === "find") {
      this.mark = this.findRows(text, projects)[0]?.key ?? null;
      return [];
    }
    if (kind === "url") {
      this.mark = this.nearRows(text, projects, parents)[0]?.key ?? null;
      return [];
    }
    if (this.browseUnsupported() !== null)
      return [];
    return this.resolveTypedPath(text, projects);
  }
  resolveTypedPath(text, projects) {
    const home = this.home();
    if (home === null)
      return [];
    this.say = null;
    const parsed = parseTypedPath(text, home, this.isLocalMac());
    const { prefix } = parsed;
    let at = parsed.start;
    for (let idx = 0;idx < parsed.segments.length; idx++) {
      const seg = parsed.segments[idx];
      const cache = this.caches.get(this.hostId);
      if (!cache)
        return [];
      cache.open.add(`${prefix}${at}`);
      const state = cache.dirs.get(at);
      if (!state)
        return requestDir(cache, at);
      if (state.kind === "loading")
        return [];
      if (state.kind === "not_found") {
        this.mark = null;
        this.say = `There is no folder ${displayPath(at, home)} on ${this.there()}.`;
        return [];
      }
      if (state.kind === "unreadable" || state.kind === "failed") {
        this.mark = `${prefix}${at}`;
        return [];
      }
      const entry = findEntry(state.entries, seg);
      if (!entry) {
        const miss = joinPath(at, seg);
        this.mark = null;
        this.say = `There is no folder ${displayPath(miss, home)} on ${this.there()}.`;
        return [];
      }
      if (entry.name.startsWith("."))
        cache.dots.add(at);
      at = joinPath(at, entry.name);
      if (entry.repository || projects.has(at)) {
        this.mark = `${prefix}${at}`;
        if (idx + 1 < parsed.segments.length || parsed.rest !== "") {
          let typedFull = at;
          for (const more of parsed.segments.slice(idx + 1))
            typedFull = joinPath(typedFull, more);
          if (parsed.rest !== "")
            typedFull = joinPath(typedFull, parsed.rest);
          this.say = `${displayPath(typedFull, home)} is part of ${baseName(at)}.`;
        }
        return [];
      }
    }
    const cache = this.caches.get(this.hostId);
    if (!cache)
      return [];
    cache.open.add(`${prefix}${at}`);
    if (parsed.rest === "") {
      this.mark = `${prefix}${at}`;
      return requestDir(cache, at);
    }
    if (parsed.rest.startsWith("."))
      cache.dots.add(at);
    const state = cache.dirs.get(at);
    if (!state)
      return requestDir(cache, at);
    if (state.kind === "loading")
      return [];
    if (state.kind === "not_found") {
      this.mark = null;
      this.say = `There is no folder ${displayPath(at, home)} on ${this.there()}.`;
      return [];
    }
    if (state.kind === "unreadable" || state.kind === "failed") {
      this.mark = `${prefix}${at}`;
      return [];
    }
    const visible = visibleEntries(cache, at);
    const restLower = parsed.rest.toLowerCase();
    const matched = visible.find((e) => e.name === parsed.rest) ?? visible.find((e) => e.name.toLowerCase() === restLower) ?? visible.find((e) => e.name.toLowerCase().startsWith(restLower));
    if (matched) {
      this.mark = `${prefix}${joinPath(at, matched.name)}`;
    } else {
      this.mark = null;
      this.say = `Nothing in ${displayPath(at, home)} begins with ${parsed.rest}.`;
    }
    return [];
  }
  tabComplete(text, projects, parents) {
    if (this.kind(text) !== "dir")
      return null;
    const home = this.home();
    if (home === null)
      return null;
    const parsed = parseTypedPath(text, home, this.isLocalMac());
    if (parsed.rest === "")
      return null;
    const cache = this.caches.get(this.hostId);
    if (!cache)
      return null;
    const dirNorm = resolveCanonicalDir(cache, parsed.start, parsed.segments, projects);
    if (dirNorm === null)
      return null;
    const state = cache.dirs.get(dirNorm);
    if (state?.kind !== "loaded")
      return null;
    const restLower = parsed.rest.toLowerCase();
    const wantDot = parsed.rest.startsWith(".");
    const matches = state.entries.filter((e) => e.name.startsWith(".") === wantDot && e.name.toLowerCase().startsWith(restLower));
    if (matches.length === 0)
      return null;
    let common = matches[0].name;
    for (const entry of matches.slice(1)) {
      while (!entry.name.toLowerCase().startsWith(common.toLowerCase()))
        common = common.slice(0, -1);
    }
    const slash = matches.length === 1 && !matches[0].repository && !projects.has(joinPath(dirNorm, common)) ? "/" : "";
    const next = `${fieldPrefix(dirNorm, home)}${common}${slash}`;
    const fetch = this.onTextChanged(next, projects, parents);
    return { next, fetch };
  }
  revealFolder(path) {
    const home = this.home();
    const norm = normalizePath(path);
    const key = treeKey(norm, home);
    const cache = this.caches.get(this.hostId);
    const fetch = cache ? openAncestors(cache, norm, home) : [];
    this.mark = key;
    this.say = null;
    return { key, fetch };
  }
  nearRows(text, projects, parents) {
    const home = this.home();
    const kind = this.kind(text);
    if (kind === "pick") {
      if (projects.size === 0)
        return [];
      const suggestions = this.cache()?.suggestions;
      if (suggestions?.kind !== "loaded")
        return [];
      const out = [];
      for (const raw of suggestions.dirs) {
        const dir = normalizePath(raw);
        if (projects.has(dir))
          continue;
        out.push({
          key: `t:${dir}`,
          path: dir,
          name: baseName(dir),
          sub: displayPath(parentDir(dir), home),
          kind: "likely",
          depth: 0,
          expanded: null,
          mark: "repository"
        });
        if (out.length >= MAX_LIKELY)
          break;
      }
      return out;
    }
    if (kind === "url") {
      const name = repoNameFromUrl(text);
      if (name === null)
        return [];
      const list = [];
      for (const parent of parents) {
        if (list.length >= MAX_DESTS)
          break;
        list.push(parent);
      }
      if (list.length === 0 && home !== null)
        list.push(joinPath(home, "code"));
      return list.map((parent) => {
        const dest = joinPath(parent, name);
        return {
          key: `c:${dest}`,
          path: dest,
          name: displayPath(dest, home),
          sub: null,
          kind: "clone_dest",
          depth: 0,
          expanded: null,
          mark: "none"
        };
      });
    }
    return [];
  }
  treeLines(projects) {
    const cache = this.cache();
    if (!cache || cache.tooOld !== null)
      return [];
    const out = [];
    const roots = [
      ["d:", "/", "/", "Whole disk"],
      ...cache.userHome !== null ? [["h:", normalizePath(cache.userHome), "~", "Home folder"]] : []
    ];
    for (const [prefix, path, name, sub] of roots) {
      const key = `${prefix}${path}`;
      const open = cache.open.has(key);
      out.push({
        kind: "row",
        row: { key, path, name, sub, kind: "tree", depth: 0, expanded: open, mark: "none" }
      });
      if (open)
        walkTree(cache, prefix, path, 1, projects, out);
    }
    return out;
  }
  findRows(text, projects) {
    if (this.browseUnsupported() !== null)
      return [];
    const query = text.trim().toLowerCase();
    if (query === "")
      return [];
    const home = this.home();
    const seen = new Set;
    const hits = [];
    const suggestions = this.cache()?.suggestions;
    if (suggestions?.kind === "loaded") {
      for (const raw of suggestions.dirs) {
        const dir = normalizePath(raw);
        if (projects.has(dir) || seen.has(dir))
          continue;
        seen.add(dir);
        const name = baseName(dir);
        if (name.toLowerCase().includes(query)) {
          hits.push({
            key: `t:${dir}`,
            path: dir,
            name,
            sub: displayPath(parentDir(dir), home),
            kind: "match",
            depth: 0,
            expanded: null,
            mark: "repository"
          });
        }
      }
    }
    for (const line of this.treeLines(projects)) {
      if (line.kind !== "row")
        continue;
      const { row } = line;
      if (row.depth === 0 || seen.has(row.path))
        continue;
      seen.add(row.path);
      if (row.name.toLowerCase().includes(query)) {
        hits.push({
          key: `f:${row.path}`,
          path: row.path,
          name: row.name,
          sub: displayPath(parentDir(row.path), home),
          kind: "match",
          depth: 0,
          expanded: null,
          mark: row.mark
        });
      }
    }
    hits.sort((a, b) => {
      const aPrefix = Number(a.name.toLowerCase().startsWith(query));
      const bPrefix = Number(b.name.toLowerCase().startsWith(query));
      if (bPrefix !== aPrefix)
        return bPrefix - aPrefix;
      const aLeaf = Number(a.mark !== "none");
      const bLeaf = Number(b.mark !== "none");
      if (bLeaf !== aLeaf)
        return bLeaf - aLeaf;
      return a.name.localeCompare(b.name);
    });
    return hits;
  }
  dirContainsChild(parent, childName) {
    const state = this.cache()?.dirs.get(normalizePath(parent));
    if (state?.kind !== "loaded")
      return false;
    const lower = childName.toLowerCase();
    return state.entries.some((e) => e.name.toLowerCase() === lower);
  }
  actionForRow(text, kind, row) {
    const name = baseName(row.path);
    if (kind === "url") {
      const repoName = repoNameFromUrl(text);
      if (repoName === null)
        return null;
      const dest = row.kind === "clone_dest" ? row.path : joinPath(row.path, repoName);
      if (row.mark !== "none") {
        return {
          path: row.path,
          target: null,
          verb: "Clone",
          name: repoName,
          primary: true,
          enterActs: false,
          note: `${name} is a repository. Choose a folder beside it.`,
          refused: true
        };
      }
      if (this.dirContainsChild(parentDir(dest), repoName)) {
        return {
          path: dest,
          target: null,
          verb: "Clone",
          name: repoName,
          primary: true,
          enterActs: false,
          note: "There is a folder with this name already.",
          refused: true
        };
      }
      return {
        path: dest,
        target: { kind: "dir", path: dest },
        verb: "Clone",
        name: repoName,
        primary: true,
        enterActs: row.kind === "clone_dest",
        note: null,
        refused: false
      };
    }
    const direct = this.pathAction(row.path, row.mark);
    if (direct !== null)
      return direct;
    const dirState = this.cache()?.dirs.get(normalizePath(row.path));
    if (dirState && (dirState.kind === "unreadable" || dirState.kind === "not_found" || dirState.kind === "failed")) {
      return {
        path: row.path,
        target: null,
        verb: "Add",
        name,
        primary: false,
        enterActs: false,
        note: null,
        refused: false
      };
    }
    const cache = this.cache();
    const repoCount = cache ? visibleEntries(cache, row.path).filter((e) => e.repository).length : 0;
    return {
      path: row.path,
      target: { kind: "dir", path: row.path },
      verb: "Add",
      name,
      primary: false,
      enterActs: false,
      note: repoCountNote(repoCount),
      refused: false
    };
  }
  list(text, projects, parents) {
    const kind = this.kind(text);
    const near = this.nearRows(text, projects, parents);
    const showsNear = kind === "url" || near.length > 0;
    const tree = kind === "find" ? [] : this.treeLines(projects);
    const matches = kind === "find" ? this.findRows(text, projects) : [];
    const listed = { kind, showsNear, near, tree, matches, action: null };
    const markedRow = this.mark !== null ? findListRow(listed, this.mark) : null;
    const action = (markedRow !== null ? this.actionForRow(text, kind, markedRow) : null) ?? (this.browseUnsupported() !== null ? this.directAction(text, kind, projects) : null);
    return { ...listed, action };
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/index.ts
import { InputState, ScrollHandle as ScrollHandle2 } from "gpui-base";
import { View } from "gpui-kit";
import { checking as checking3, closeOverlay, home as home2, props, setShared as setShared8, window as window3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/hc-tabs.ts
var leadingInHc = (state) => {
  const holding = new Set(state.sessions.filter(runningInHc).map((s) => sessionKey(s.session)));
  return {
    ...state,
    sessions: state.sessions.map((s) => {
      const starter = starterOf(s);
      return starter === null || holding.has(sessionKey(starter)) ? s : { ...s, parent: null };
    })
  };
};
var projectGroups2 = (state) => projectGroups(state).map((group) => ({ ...group, tops: group.tops.filter(runningInHc) }));

// packages/state/src/project-space.ts
var TAB_PREFIX = "vibest-";
var local = (id) => id.slice(id.indexOf("/") + 1);
var projectSpace = (projectId) => `${TAB_PREFIX}${projectId}`;
var isProjectSpace = (id) => local(id).startsWith(TAB_PREFIX);
var isProjectTab = (tab) => local(tab ?? "").startsWith(TAB_PREFIX);
var placeOfSpace = (groups, space) => {
  for (const group of groups) {
    const member = group.members.find((m) => m.machine === space.machine && projectSpace(m.project.project.projectId) === local(space.id));
    if (member)
      return { group, member };
  }
  return null;
};

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
import { checking, panes, shared as shared4, spaces as spaces2 } from "herdr";

// packages/state/src/project-tabs.ts
var PROJECT_TABS_MAX = 12;
var EMPTY_PROJECT_TAB_LIST = { entries: [], activeKey: null, mru: [] };
var EMPTY_PROJECT_TABS = { byProject: {} };
var sessionTabKey = (ref) => `session:${sessionKey(ref)}`;
var entryTabKey = (entry) => sessionTabKey(entry);
var isClosableEntry = (entry) => !(entry.topLevel && entry.running);
var projectTabList = (state, projectKey) => state.byProject[projectKey] ?? EMPTY_PROJECT_TAB_LIST;
var sameEntry = (a, b) => sameSession(a, b) && a.title === b.title && (a.name ?? "") === (b.name ?? "") && a.topLevel === b.topLevel && a.running === b.running;
var sameList = (a, b) => {
  if (a.activeKey !== b.activeKey || a.entries.length !== b.entries.length || a.mru.length !== b.mru.length) {
    return false;
  }
  for (let i = 0;i < a.entries.length; i += 1) {
    const left = a.entries[i];
    const right = b.entries[i];
    if (!left || !right || !sameEntry(left, right))
      return false;
  }
  for (let i = 0;i < a.mru.length; i += 1) {
    if (a.mru[i] !== b.mru[i])
      return false;
  }
  return true;
};
var projectTabsEqual = (a, b) => {
  const keysA = Object.keys(a.byProject);
  const keysB = Object.keys(b.byProject);
  if (keysA.length !== keysB.length)
    return false;
  for (const key of keysA) {
    const left = a.byProject[key];
    const right = b.byProject[key];
    if (!left || !right || !sameList(left, right))
      return false;
  }
  return true;
};
var bumpMru = (mru, key, valid) => [
  key,
  ...mru.filter((k) => k !== key && valid.has(k))
];
var evictionIndex = (entries, mru, keepKey) => {
  const rank = new Map(mru.map((key, index) => [key, index]));
  let victim = -1;
  let worstRank = -1;
  for (let i = 0;i < entries.length; i += 1) {
    const entry = entries[i];
    if (!entry || !isClosableEntry(entry))
      continue;
    const key = entryTabKey(entry);
    if (key === keepKey)
      continue;
    const mruIndex = rank.get(key);
    if (mruIndex === undefined)
      return i;
    if (mruIndex > worstRank) {
      worstRank = mruIndex;
      victim = i;
    }
  }
  return victim;
};
var capEntries = (entries, mru, keepKey, max) => {
  const limit = Math.max(1, max);
  const kept = [...entries];
  while (kept.length > limit) {
    const index = evictionIndex(kept, mru, keepKey);
    if (index === -1)
      break;
    kept.splice(index, 1);
  }
  const valid = new Set(kept.map(entryTabKey));
  return { entries: kept, mru: mru.filter((k) => valid.has(k)) };
};
var isTopLevelSession = (entry) => entry.topLevel;
var orderTopsFirst = (entries) => [
  ...entries.filter(isTopLevelSession),
  ...entries.filter((entry) => !isTopLevelSession(entry))
];
var withOptionalName = (entry, name) => {
  const clean = name?.trim() ?? "";
  return clean === "" ? entry : { ...entry, name: clean };
};
var mergeEntry = (prev, next) => withOptionalName({
  kind: "session",
  environmentId: prev.environmentId,
  sessionId: prev.sessionId,
  title: next.title || prev.title,
  topLevel: next.topLevel,
  running: next.running
}, next.name ?? prev.name);
var withProjectList = (state, projectKey, list) => {
  if (list.entries.length === 0) {
    const { [projectKey]: _removed, ...rest } = state.byProject;
    return { byProject: rest };
  }
  return { byProject: { ...state.byProject, [projectKey]: list } };
};
var activateProjectTab = (state, projectKey, entry, max = PROJECT_TABS_MAX) => {
  if (!projectKey)
    return state;
  const list = projectTabList(state, projectKey);
  const key = entryTabKey(entry);
  const existing = list.entries.findIndex((item) => entryTabKey(item) === key);
  const updated = orderTopsFirst(existing === -1 ? [...list.entries, entry] : list.entries.map((item, i) => i === existing ? mergeEntry(item, entry) : item));
  const valid = new Set(updated.map(entryTabKey));
  const mru = bumpMru(list.mru, key, valid);
  const capped = capEntries(updated, mru, key, max);
  return withProjectList(state, projectKey, { entries: capped.entries, activeKey: key, mru: capped.mru });
};
var lastActiveProjectTab = (state, projectKey, environmentId) => {
  const list = projectTabList(state, projectKey);
  const fits = (entry) => environmentId === undefined || entry.environmentId === environmentId;
  if (list.entries.length === 0)
    return null;
  const byKey = new Map(list.entries.map((entry) => [entryTabKey(entry), entry]));
  if (list.activeKey !== null) {
    const active = byKey.get(list.activeKey);
    if (active && fits(active))
      return active;
  }
  for (const key of list.mru) {
    const match = byKey.get(key);
    if (match && fits(match))
      return match;
  }
  return list.entries.find(fits) ?? null;
};
var normalizeList = (raw, max) => {
  if (!raw || !Array.isArray(raw.entries))
    return null;
  const seen = new Set;
  const entries = [];
  for (const item of raw.entries) {
    if (!item || item.kind !== "session" || !item.environmentId || !item.sessionId || item.topLevel === undefined || item.running === undefined) {
      continue;
    }
    const entry = withOptionalName({
      kind: "session",
      environmentId: String(item.environmentId),
      sessionId: String(item.sessionId),
      title: String(item.title ?? ""),
      topLevel: item.topLevel,
      running: item.running
    }, item.name === undefined ? undefined : String(item.name));
    const key = entryTabKey(entry);
    if (seen.has(key))
      continue;
    seen.add(key);
    entries.push(entry);
  }
  if (entries.length === 0)
    return null;
  const ordered = orderTopsFirst(entries);
  const rawMru = Array.isArray(raw.mru) ? raw.mru.map(String) : [];
  const mru = [...new Set(rawMru.filter((k) => seen.has(k)))];
  const storedActive = String(raw.activeKey ?? "");
  const activeKey = seen.has(storedActive) ? storedActive : mru[0] ?? null;
  const capped = capEntries(ordered, mru, activeKey ?? "", max);
  const keptKeys = new Set(capped.entries.map(entryTabKey));
  return {
    entries: capped.entries,
    activeKey: activeKey && keptKeys.has(activeKey) ? activeKey : capped.mru[0] ?? null,
    mru: capped.mru
  };
};
var parseProjectTabs = (raw, max = PROJECT_TABS_MAX) => {
  if (!raw)
    return EMPTY_PROJECT_TABS;
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return EMPTY_PROJECT_TABS;
  }
  if (!parsed || !parsed.byProject)
    return EMPTY_PROJECT_TABS;
  const byProject = {};
  for (const [projectKey, list] of Object.entries(parsed.byProject)) {
    if (!projectKey)
      continue;
    const normalized = normalizeList(list, max);
    if (normalized)
      byProject[projectKey] = normalized;
  }
  return { byProject };
};
var serializeProjectTabs = (state) => JSON.stringify(state);

// apps/vibest-herdr-app-layout/src/shared/focus-target.ts
var resolveActiveFocus = (focus, allSpaces) => {
  if (!focus)
    return null;
  const activeSpace = allSpaces.find((s) => s.active);
  if (activeSpace && focus.space && focus.space !== activeSpace.id)
    return null;
  return focus;
};
var groupLookup = (groups) => {
  const map = new Map;
  for (const group of groups) {
    for (const session of group.sessions)
      map.set(sessionKey(session.session), group);
  }
  return map;
};
var resolveFocusedVibestSession = (groups, sessions, allPanes, focus) => {
  if (!focus)
    return null;
  const byTerminal = new Map;
  for (const session of sessions) {
    if (session.address !== null)
      byTerminal.set(session.address, session);
  }
  const bySession = groupLookup(groups);
  const direct = focus.pane === null ? [] : [focus.terminal, focus.shown].filter((t) => t !== null);
  for (const terminal of direct) {
    const match = byTerminal.get(terminal);
    if (!match)
      continue;
    const group = bySession.get(sessionKey(match.session));
    if (group)
      return { kind: "session", group, session: match };
  }
  for (const pane of allPanes) {
    if (pane.tab !== focus.tab || pane.terminal === null)
      continue;
    const match = byTerminal.get(pane.terminal);
    if (!match)
      continue;
    const group = bySession.get(sessionKey(match.session));
    if (group)
      return { kind: "session", group, session: match };
  }
  return null;
};
var rootTop = (group, session) => {
  const byId = new Map(group.sessions.map((s) => [sessionKey(s.session), s]));
  let current = session;
  const seen = new Set;
  while (current && current.parent !== null) {
    const key = sessionKey(current.session);
    if (seen.has(key))
      break;
    seen.add(key);
    current = byId.get(sessionKey(starterOf(current)));
  }
  return current && group.tops.includes(current) ? current : null;
};
var resolveSelection = (groups, drawn) => {
  for (const group of groups) {
    const top = group.tops.find((s) => s.address !== null && drawn.has(s.address));
    if (top)
      return { group, top };
  }
  for (const group of groups) {
    const child = group.sessions.find((s) => s.address !== null && drawn.has(s.address));
    if (child)
      return { group, top: rootTop(group, child) };
  }
  return null;
};
var lastSelection = (groups, recent, tabs) => {
  const lastKey = recent.find((key) => groups.some((g) => g.key === key));
  const group = groups.find((g) => g.key === lastKey) ?? groups[0];
  if (!group)
    return null;
  const { activeKey } = projectTabList(tabs, group.key);
  return { group, top: group.tops.find((s) => sessionTabKey(s.session) === activeKey) ?? mainSession(group.tops) };
};
// packages/schema/src/asked.ts
var ACTIONS = new Map([
  ["command", "Run a command"],
  ["edit", "Edit a file"],
  ["read", "Read a file"],
  ["search", "Search"],
  ["web", "Access the web"],
  ["agent", "Start an agent"]
]);

// packages/state/src/automations.ts
var import_cronstrue = __toESM(require_cronstrue(), 1);
var UNITS = new Map([
  ["ms", "millisecond"],
  ["s", "second"],
  ["m", "minute"],
  ["h", "hour"],
  ["d", "day"]
]);
var STATUS_TEXT = new Map([
  ["active", "Active"],
  ["paused", "Paused"],
  ["done", "Finished"]
]);

// packages/state/src/turn-replies.ts
var TURN_ENDED = new Set([
  "session.execution.completed",
  "session.execution.failed",
  "session.execution.interrupted",
  "session.execution.unresolved"
]);

// packages/state/src/watch-state.ts
var emptyState = (note) => ({
  projects: [],
  sessions: [],
  localEnvironmentId: null,
  environments: [],
  localKind: null,
  harnesses: [],
  issues: [],
  replies: [],
  note
});
var placed = (state, live) => ({
  ...state,
  sessions: state.sessions.map((s) => runningInHc(s) ? { ...s, address: live.get(s.session.sessionId) ?? null } : s)
});
var viewOf = (raw, note) => raw === "" ? emptyState(note) : JSON.parse(raw);
var harnessListsOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var issuesOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var repliesOf = (raw) => raw === "" ? [] : JSON.parse(raw);

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var HUB_PAGES = ["attention", "automation"];

// apps/vibest-herdr-app-layout/src/shared/layout-tree.ts
var MAIN = "main";
var PROJECT_HOME = "project-home";
var RIGHT_PANEL = "right-panel";
var findNode = (node, id) => {
  if (node?.id === id)
    return node;
  for (const child of node?.children ?? []) {
    const found = findNode(child, id);
    if (found)
      return found;
  }
  return;
};
var panelMode = (root) => {
  if (findNode(root, "workspace-main")?.hidden)
    return "panel";
  const chat = findNode(root, "chat-tabs");
  if (chat && !chat.hidden)
    return "chat";
  return findNode(root, RIGHT_PANEL)?.hidden ? "hidden" : "split";
};
var panelVisibility = (mode) => ({
  "workspace-main": mode !== "panel",
  "chat-tabs": mode === "chat",
  [RIGHT_PANEL]: mode === "split" || mode === "panel"
});

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window } from "herdr";
var liveLayout = () => {
  const raw = layout();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
};

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared2, shared as shared2, spaces } from "herdr";

// packages/state/src/panel-tabs.ts
var PINNED_TAB = "overview";
var isPinnedTab = (tab) => tab === PINNED_TAB;
var ALL_TABS = [
  "overview",
  "agents",
  "issues",
  "notes",
  "library",
  "files",
  "changes",
  "prs"
];
var DEFAULT_OPEN = ["overview", "agents", "issues"];
var pinnedFirst = (open) => [
  PINNED_TAB,
  ...open.filter((tab) => !isPinnedTab(tab))
];
var openTabs = (saved) => {
  const open = saved.flatMap((name, at) => ALL_TABS.filter((tab) => tab === name && saved.indexOf(name) === at));
  return open.length > 0 ? pinnedFirst(open) : DEFAULT_OPEN;
};

// packages/state/src/panel-state.ts
var isPanelTab = (item) => ALL_TABS.some((tab) => tab === item);
var initial = {
  badges: { agents: 0, issues: 0 },
  open: openTabs([]),
  files: [],
  preview: null,
  active: "overview",
  issuesView: "board",
  flipped: [],
  filesTreeOpen: true,
  mdSource: false
};
var validActive = (item) => isPanelTab(item) || Object(item) === item ? item : "overview";
var restoreListPreview = (state) => {
  const preview = state.preview;
  const tab = preview ? listTabOf(preview) : null;
  if (!preview || tab === null)
    return state;
  const wasActive = !isPanelTab(state.active) && sameFile(state.active, preview);
  const files = state.files.filter((file) => !sameFile(file, preview));
  const open = isPinnedTab(tab) || state.open.includes(tab) ? state.open : [...state.open, tab];
  const existing = state.lists?.open?.[tab];
  const nextOpen = existing ? state.lists?.open ?? {} : { ...state.lists?.open, [tab]: preview };
  return {
    ...state,
    open,
    files,
    preview: null,
    active: wasActive ? tab : state.active,
    lists: { open: nextOpen, hidden: state.lists?.hidden ?? [] }
  };
};
var normalizePanels = (panels) => {
  let changed = false;
  const entries = [];
  for (const [key, saved] of Object.entries(panels)) {
    const base = {
      ...initial,
      ...saved,
      active: validActive(saved.active),
      open: openTabs(saved.open)
    };
    const next = restoreListPreview(base);
    if (next !== base)
      changed = true;
    entries.push([key, next]);
  }
  return changed ? Object.fromEntries(entries) : panels;
};
var projectPanel = (panels, key, hasRepository = () => false) => {
  const saved = panels[key];
  if (!saved)
    return hasRepository() ? { ...initial, open: [...initial.open, "prs"] } : initial;
  return { ...initial, ...saved, active: validActive(saved.active), open: openTabs(saved.open) };
};
var patchPanel = (panels, key, patch, hasRepository) => ({
  ...panels,
  [key]: { ...projectPanel(panels, key, hasRepository), ...patch }
});

// apps/vibest-herdr-app-layout/src/shared/view-state-slots.ts
var text = (stored) => String(stored ?? "");
var json = (stored, empty) => {
  const raw = text(stored);
  if (raw === "")
    return empty;
  const value = JSON.parse(raw);
  return value;
};
var jsonSlot = (key, empty) => ({
  key,
  parse: (stored) => json(stored, empty),
  serialize: (value) => JSON.stringify(value)
});
var listSlot = (key) => ({
  key,
  parse: (stored) => Array.isArray(stored) ? stored.map(String) : [],
  serialize: (value) => value
});
var noKinds = {};
var noMarks = {};
var noCounts = { attention: 0, automation: 0, projects: {} };
var noAttention = [];
var VIEW = {
  projectTabs: {
    key: "vibest.environment.project-tabs",
    parse: (stored) => parseProjectTabs(text(stored)),
    serialize: serializeProjectTabs
  },
  panels: {
    key: "vibest.environment.panels",
    parse: (stored) => normalizePanels(json(stored, {})),
    serialize: (value) => JSON.stringify(value)
  },
  projectMarks: jsonSlot("vibest.project-marks", noMarks),
  machineKinds: jsonSlot("vibest.environment.machine-kinds", noKinds),
  machineIcons: jsonSlot("vibest.machine-icons", noKinds),
  hubCounts: {
    key: "vibest.hub-counts",
    parse: (stored) => ({ ...noCounts, ...json(stored, noCounts) }),
    serialize: (value) => JSON.stringify(value)
  },
  attention: jsonSlot("vibest.attention", noAttention),
  hub: jsonSlot("vibest.hub", null),
  vibestdVersion: {
    key: "vibest.vibestd-version",
    parse: text,
    serialize: (value) => value
  },
  vibestUpdate: jsonSlot("vibest.update.state", null),
  foldedMachines: {
    key: "machines.folded",
    parse: (stored) => {
      try {
        return json(stored, []).map(String);
      } catch {
        return [];
      }
    },
    serialize: (value) => JSON.stringify(value)
  },
  foldedProjects: listSlot("vibest.folded-projects"),
  recentProjects: listSlot("vibest.recent"),
  recentPlaces: listSlot("vibest.recent-places")
};
var SIGNAL = {
  projectTabsSync: "vibest.environment.project-tabs-sync",
  pendingLaunch: "vibest.environment.pending-launch",
  starting: "vibest.environment.starting",
  panelFocus: "vibest.panel-focus",
  panelClosedAt: "vibest.panel-close-at",
  panelShownAt: "vibest.panel-shown-at",
  contextAction: "vibest.environment.context-action",
  openMenu: "vibest.open-menu",
  filesAction: "vibest.files-action",
  stopPending: "vibest.stop-pending",
  archivePending: "vibest.archive-pending",
  switcherSteps: "vibest.switcher-steps",
  hubPage: "vibest.hub-page",
  hubItem: "vibest.hub-item",
  panelIssue: "vibest.environment.panel-issue",
  changesTarget: "vibest.environment.changes-target",
  homeEnvironment: "vibest.environment.home-environment",
  startAsked: "vibest.environment.start-asked",
  shownTab: "vibest.environment.shown-tab",
  addedProject: "vibest.environment.added-project",
  refreshProjects: "vibest.environment.refresh-projects",
  renameSession: "vibest.rename-session"
};

// apps/vibest-herdr-app-layout/src/shared/view-state.ts
import { setShared, shared } from "herdr";
var storedAt = (key) => {
  const value = shared(key);
  if (Array.isArray(value))
    return value.map(String);
  return value === null || value === undefined ? null : String(value);
};
var kept = (slot) => {
  let known = null;
  return {
    get: () => {
      const stored = storedAt(slot.key);
      if (known === null || known.stored !== stored)
        known = { stored, value: slot.parse(stored) };
      return known.value;
    },
    set: (value) => {
      setShared(slot.key, slot.serialize(value));
    },
    setIfChanged: (value) => {
      const next = slot.serialize(value);
      if (next !== storedAt(slot.key))
        setShared(slot.key, next);
    }
  };
};
var viewState = {
  projectTabs: kept(VIEW.projectTabs),
  panels: kept(VIEW.panels),
  projectMarks: kept(VIEW.projectMarks),
  machineKinds: kept(VIEW.machineKinds),
  machineIcons: kept(VIEW.machineIcons),
  hubCounts: kept(VIEW.hubCounts),
  attention: kept(VIEW.attention),
  hub: kept(VIEW.hub),
  vibestdVersion: kept(VIEW.vibestdVersion),
  vibestUpdate: kept(VIEW.vibestUpdate),
  foldedMachines: kept(VIEW.foldedMachines),
  foldedProjects: kept(VIEW.foldedProjects),
  recentProjects: kept(VIEW.recentProjects),
  recentPlaces: kept(VIEW.recentPlaces)
};

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
var SYNC_KEY = SIGNAL.projectTabsSync;
var PENDING_MS = 1000;
var fullKeyOf = (projectKey, tabKey) => `${projectKey}\x00${tabKey}`;
var writeSyncState = (next) => {
  const raw = JSON.stringify(next);
  if (String(shared2(SYNC_KEY) ?? "") !== raw)
    setShared2(SYNC_KEY, raw);
};
var readProjectTabs = () => viewState.projectTabs.get();
var writeProjectTabs = (next) => {
  viewState.projectTabs.setIfChanged(next);
};
var sessionTabEntryFrom = (session) => ({
  kind: "session",
  environmentId: session.session.environmentId,
  sessionId: session.session.sessionId,
  title: session.session.title,
  topLevel: session.parent === null,
  running: runningInHc(session)
});
var recordActivatedProjectTab = (projectKey, entry) => {
  if (!projectKey || !entry.topLevel)
    return readProjectTabs();
  const before = readProjectTabs();
  const next = activateProjectTab(before, projectKey, entry);
  if (!projectTabsEqual(before, next))
    writeProjectTabs(next);
  writeSyncState({ pendingUntil: Date.now() + PENDING_MS, observedFullKey: fullKeyOf(projectKey, entryTabKey(entry)) });
  return next;
};
var activeFocus = () => resolveActiveFocus(focused(), spaces());
var mainPage = () => {
  const value = shared2(SIGNAL.starting);
  if (!value)
    return null;
  const page = JSON.parse(String(value));
  return page;
};
var heldConversation = () => {
  const page = mainPage();
  return page && "session" in page ? page : null;
};
var heldSession = (groups) => {
  const held = heldConversation();
  const group = groups.find((g) => g.key === held?.key);
  const session = group?.tops.find((s) => held && sameSession(s.session, held.session));
  return group && session ? { kind: "session", group, session } : null;
};
var focusedVibestSession = (groups, sessions, allPanes) => heldSession(groups) ?? resolveFocusedVibestSession(groups, sessions, allPanes, activeFocus());

// apps/vibest-herdr-app-layout/src/shared/start-places.ts
var startPlace = (request) => request.places.find((p) => p.environmentId === request.environmentId);
var startPlaces = (group) => group.members.map(({ project, ...place }) => ({
  ...place,
  projectId: project.project.projectId,
  directory: project.project.directory
}));

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
import net from "net";
import { appHome, home, readTextFile, setShared as setShared3, shared as shared3, terminals } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/http-client.ts
import { Buffer } from "buffer";
var CRLF = [13, 10];
var HEAD_END = [13, 10, 13, 10];
var indexOf = (bytes, needle, from = 0) => {
  for (let i = from;i + needle.length <= bytes.length; i++) {
    if (needle.every((b, j) => bytes[i + j] === b))
      return i;
  }
  return -1;
};
var joined = (parts) => {
  const all = new Uint8Array(parts.reduce((n, part) => n + part.length, 0));
  parts.reduce((at, part) => (all.set(part, at), at + part.length), 0);
  return all;
};
var utf8 = (bytes) => Buffer.from(bytes.slice()).toString("utf8");
var requestText = (path, { method = "GET", headers = {}, body }) => {
  const lines = Object.entries(headers).map(([k, v]) => `${k}: ${v}\r
`);
  const length = body === undefined ? "" : `content-length: ${Buffer.from(body).length}\r
`;
  return `${method} ${path} HTTP/1.0\r
connection: close\r
${lines.join("")}${length}\r
${body ?? ""}`;
};
var unchunked = (bytes) => {
  const parts = [];
  for (let at = 0;; ) {
    const line = indexOf(bytes, CRLF, at);
    const size = line < 0 ? 0 : parseInt(utf8(bytes.subarray(at, line)), 16);
    if (!(size > 0))
      return joined(parts);
    parts.push(bytes.subarray(line + 2, line + 2 + size));
    at = line + 2 + size + 2;
  }
};
var responseOf = (bytes) => {
  const end = indexOf(bytes, HEAD_END);
  if (end < 0)
    throw new Error("vibestd closed the connection before it answered");
  const head = utf8(bytes.subarray(0, end));
  const body = bytes.subarray(end + HEAD_END.length);
  const chunked = /^transfer-encoding:\s*chunked\s*$/im.test(head);
  return { status: Number(head.split(" ")[1]) || -1, text: utf8(chunked ? unchunked(body) : body) };
};
var httpClient = (connect) => {
  const open = async (path, request = {}) => {
    const socket = await connect();
    try {
      await socket.write(requestText(path, request));
    } catch (error) {
      socket.close();
      throw error;
    }
    return socket;
  };
  const send = async (path, request = {}) => {
    const socket = await open(path, request);
    const read = [];
    try {
      for (let bytes = await socket.read();bytes !== null; bytes = await socket.read())
        read.push(bytes);
    } finally {
      socket.close();
    }
    return responseOf(joined(read));
  };
  return { send, open };
};

// apps/vibest-herdr-app-layout/src/shared/refusal.ts
class VibestdError extends Error {
  tag;
  reason;
  action;
  actionBy;
  status;
  constructor(tag, message, reason, action, actionBy, status) {
    super(message);
    this.tag = tag;
    this.reason = reason;
    this.action = action;
    this.actionBy = actionBy;
    this.status = status;
  }
}
var refusalFrom = (status, body) => new VibestdError(body?._tag ?? "", body?.message ?? `vibestd answered ${status}`, body?.reason, body?.action, body?.actionBy, status);
var unknownTo = (error) => {
  if (!(error instanceof VibestdError))
    return null;
  if (error.tag === "EndpointNotFound")
    return "here";
  if (error.tag === "EnvironmentIncompatible")
    return "there";
  return null;
};
var isText = (value) => value !== null && value !== undefined && Object(value) !== value;
var fromCauseValue = (value) => {
  if (value === null || value === undefined)
    return null;
  if (isText(value))
    return value.trim() === "" ? null : value;
  if (Array.isArray(value)) {
    for (const item of value) {
      const hit = fromCauseValue(item);
      if (hit !== null)
        return hit;
    }
    return null;
  }
  return fromCauseValue(value.error) ?? fromCauseValue(value.defect) ?? fromCauseValue(value.message);
};
var streamFailureMessage = (raw) => {
  try {
    const parsed = JSON.parse(raw);
    const found = fromCauseValue(parsed);
    if (found !== null)
      return found;
  } catch {}
  return raw.trim();
};

// apps/vibest-herdr-app-layout/src/shared/sse.ts
import { Buffer as Buffer2 } from "buffer";
var STREAM_FAILURE_EVENT = "effect/http-api/stream/failure";
var HEAD_END2 = [13, 10, 13, 10];
var BLOCK_END = [10, 10];
var find = (bytes, needle) => {
  const [first = -1] = needle;
  for (let i = bytes.indexOf(first);i >= 0 && i + needle.length <= bytes.length; i = bytes.indexOf(first, i + 1)) {
    if (needle.every((b, j) => bytes[i + j] === b))
      return i;
  }
  return -1;
};
var text2 = (bytes) => Buffer2.from(bytes.slice()).toString("utf8");
var decodeCloneBlock = (block) => {
  if (block.event === STREAM_FAILURE_EVENT)
    return { kind: "failure", message: streamFailureMessage(block.body) };
  if (block.event !== "message")
    return null;
  const step = JSON.parse(block.body);
  if (step.progress !== undefined)
    return { kind: "progress", line: step.progress };
  if (step.projectId !== undefined) {
    return { kind: "done", projectId: step.projectId, directory: step.directory ?? "" };
  }
  return null;
};
var blockOf = (text) => {
  let event = "message";
  const data = [];
  for (const line of text.replaceAll("\r", "").split(`
`)) {
    if (line.startsWith("event:"))
      event = line.slice(6).trim();
    else if (line.startsWith("data:"))
      data.push(line.slice(5).trimStart());
  }
  return data.length === 0 ? null : { event, body: data.join(`
`) };
};
var frame = ({ event, body }) => {
  if (event === "message")
    return { result: [JSON.parse(body)] };
  const error = (() => {
    try {
      return JSON.parse(body);
    } catch {
      return { message: body };
    }
  })();
  return { error: { ...error, _tag: error?._tag ?? event } };
};

class SseResponse {
  status = 0;
  pending = new Uint8Array(0);
  blocks(bytes) {
    const joined = new Uint8Array(this.pending.length + bytes.length);
    joined.set(this.pending);
    joined.set(bytes, this.pending.length);
    this.pending = joined;
    if (this.status === 0) {
      const end = find(this.pending, HEAD_END2);
      if (end < 0)
        return [];
      this.status = Number(text2(this.pending.subarray(0, end)).split(" ")[1]) || -1;
      this.pending = this.pending.subarray(end + HEAD_END2.length);
    }
    if (this.status !== 200)
      return [];
    const found = [];
    for (let end = find(this.pending, BLOCK_END);end >= 0; end = find(this.pending, BLOCK_END)) {
      const next = blockOf(text2(this.pending.subarray(0, end)));
      this.pending = this.pending.subarray(end + BLOCK_END.length);
      if (next)
        found.push(next);
    }
    return found;
  }
  push(bytes) {
    return this.blocks(bytes).map(frame);
  }
  messages(bytes) {
    return this.blocks(bytes).flatMap((block) => block.event === "message" ? [block.body] : []);
  }
  errorText() {
    return text2(this.pending);
  }
  refusal() {
    try {
      const { _tag, version, protocol, generation } = JSON.parse(text2(this.pending));
      return {
        tag: String(_tag ?? ""),
        version: String(version ?? ""),
        protocol: Number(protocol ?? 0),
        generation: generation === undefined || generation === null ? null : Number(generation)
      };
    } catch {
      return { tag: "", version: "", protocol: 0, generation: null };
    }
  }
}

// packages/schema/src/headers.ts
var PROTOCOL_HEADER = "vibest-protocol";
var GENERATION_HEADER = "vibest-generation";
var SESSION_HEADER = "vibest-session-id";
var PROJECT_HEADER = "vibest-project-id";
var HARNESS_HEADER = "vibest-harness";
var APP_HEADER = "vibest-app";
var DIRECTORY_HEADER = "vibest-directory";
var ENVIRONMENT_ID_HEADER = "vibest-environment-id";
var AUTHORIZATION_HEADER = "authorization";
var USER_AGENT_HEADER = "user-agent";
var VIA_HEADER = "via";
var PREFER_HEADER = "prefer";
var MINIMAL_ANSWER = "return=minimal";
var HEADERS = [
  {
    name: PROTOCOL_HEADER,
    grammar: "integer",
    forwarded: false,
    tcp: true,
    description: "The PROTOCOL of the caller's vibest install; another is refused with ProtocolRejected. An environment sends vibest-generation and via instead"
  },
  {
    name: GENERATION_HEADER,
    grammar: "integer",
    forwarded: false,
    tcp: false,
    description: "The GENERATION of the calling environment's vibestd, sent with via; another is refused with ProtocolRejected"
  },
  {
    name: SESSION_HEADER,
    grammar: "item",
    forwarded: true,
    tcp: false,
    description: "The calling session's id (optional parameter process); without it the caller is the user"
  },
  {
    name: PROJECT_HEADER,
    grammar: "token",
    forwarded: true,
    tcp: true,
    description: "The project the call is about"
  },
  {
    name: HARNESS_HEADER,
    grammar: "item",
    forwarded: true,
    tcp: false,
    description: "The calling harness (optional parameter session: its harness session)"
  },
  {
    name: APP_HEADER,
    grammar: "item",
    forwarded: true,
    tcp: false,
    description: "The app the user acts through (optional parameter session)"
  },
  {
    name: DIRECTORY_HEADER,
    grammar: "path",
    forwarded: true,
    tcp: false,
    description: "The caller's folder, an absolute path as raw UTF-8 bytes, not percent-encoded; a user's call without vibest-project-id is about the project registered for it"
  },
  {
    name: ENVIRONMENT_ID_HEADER,
    grammar: "uuid",
    forwarded: false,
    tcp: true,
    description: "The UUID of the destination environment; omit for a local call"
  },
  {
    name: AUTHORIZATION_HEADER,
    grammar: "bearer",
    forwarded: false,
    tcp: true,
    description: "Bearer token vibestd wrote at its start; required on the TCP listener, not used on the Unix socket"
  },
  {
    name: USER_AGENT_HEADER,
    grammar: "products",
    forwarded: true,
    tcp: true,
    description: "vibest-<harness>/<version> from a harness integration"
  },
  {
    name: VIA_HEADER,
    grammar: "via",
    forwarded: false,
    tcp: false,
    description: "1.1 <environmentId>: the environment a call between environments comes from"
  },
  {
    name: PREFER_HEADER,
    grammar: "preference",
    forwarded: false,
    tcp: true,
    description: `${MINIMAL_ANSWER} (RFC 7240), optional: a buffered JSON 200 over 20 KiB may be the Spilled schema instead of the success schema; otherwise the success schema comes back whole. Event streams and errors are unchanged`
  }
];
var bearer = (token) => `Bearer ${token}`;

// apps/vibest-herdr-app-layout/src/shared/vibest-api.ts
var routes = (table) => table;
var ROUTES = routes({
  "agent.list": ["GET", "/api/agent"],
  "attention.list": ["GET", "/api/attention"],
  "attention.resolve": ["POST", "/api/attention/resolve"],
  "experimental.attention.ui": ["GET", "/api/experimental/attention/:attentionId/ui"],
  "automation.create": ["POST", "/api/automation"],
  "automation.list": ["GET", "/api/automation"],
  "automation.remove": ["DELETE", "/api/automation/:automationId"],
  "automation.pause": ["POST", "/api/automation/:automationId/pause"],
  "automation.resume": ["POST", "/api/automation/:automationId/resume"],
  "automation.runNow": ["POST", "/api/automation/:automationId/run-now"],
  "event.subscribe": ["GET", "/api/event"],
  "experimental.session.form.list": ["GET", "/api/experimental/session/:sessionId/form"],
  "experimental.session.form.reply": ["POST", "/api/experimental/session/:sessionId/form/:formId/reply"],
  "experimental.session.permission.list": ["GET", "/api/experimental/session/:sessionId/permission"],
  "experimental.session.permission.reply": ["POST", "/api/experimental/session/:sessionId/permission/:requestId/reply"],
  "experimental.usage.list": ["GET", "/api/experimental/usage"],
  "fs.directory.list": ["GET", "/api/fs/directory"],
  "harness.list": ["GET", "/api/harness"],
  "harness.models": ["GET", "/api/harness/:harness/model"],
  "issue.create": ["POST", "/api/issue"],
  "issue.get": ["GET", "/api/issue/:issueId"],
  "issue.list": ["GET", "/api/issue"],
  "issue.update": ["PATCH", "/api/issue/:issueId"],
  "environment.list": ["GET", "/api/environment"],
  "project.add": ["POST", "/api/project/location"],
  "project.archive": ["POST", "/api/project/:projectId/archive"],
  "project.clone": ["POST", "/api/project/clone"],
  "project.current": ["GET", "/api/project/current"],
  "project.list": ["GET", "/api/project"],
  "project.suggestion.list": ["GET", "/api/project/suggestion"],
  "server.ping": ["GET", "/api/server/ping"],
  "session.archive": ["POST", "/api/session/:sessionId/archive"],
  "session.get": ["GET", "/api/session/:sessionId"],
  "session.handoff": ["POST", "/api/session/:sessionId/handoff"],
  "session.launch": ["POST", "/api/session/launch"],
  "session.list": ["GET", "/api/session"],
  "session.markSeen": ["POST", "/api/session/:sessionId/mark-seen"],
  "session.send": ["POST", "/api/session/:sessionId/send"],
  "session.status": ["GET", "/api/session/status"],
  "session.stop": ["POST", "/api/session/:sessionId/stop"],
  "worktree.list": ["GET", "/api/worktree"]
});
var queryText = (query) => {
  const pairs = Object.entries(query).filter(([, value]) => value !== undefined).map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`);
  return pairs.length === 0 ? "" : `?${pairs.join("&")}`;
};
var target = (id, ...[request]) => {
  const params = request?.params ?? {};
  const path = ROUTES[id][1].replace(/:(\w+)/g, (_, name) => encodeURIComponent(params[name]));
  return `${path}${queryText(request?.query ?? {})}`;
};
var requestFor = (auth, id, ...[request]) => {
  const { environmentId, projectId } = request ?? {};
  const headers = {
    ...auth,
    ...projectId !== undefined && { [PROJECT_HEADER]: projectId },
    ...environmentId !== undefined && { [ENVIRONMENT_ID_HEADER]: environmentId }
  };
  const method = ROUTES[id][0];
  const init = request?.payload === undefined ? { method, headers } : { method, headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify(request.payload) };
  return { path: target(id, request), init };
};

// packages/schema/src/version.ts
var PROTOCOL = 75;

// apps/vibest-herdr-app-layout/src/shared/vibest-feed.ts
var STATE = "vibest.environment.state";
var HARNESSES = "vibest.environment.harnesses";
var ISSUES = "vibest.environment.issues";
var REPLIES = "vibest.environment.replies";
var CONNECTING = "Connecting…";
var auth = (d) => ({
  [AUTHORIZATION_HEADER]: bearer(d.token),
  [PROTOCOL_HEADER]: String(PROTOCOL)
});

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
var vibestHome = async () => {
  const text = await readTextFile(`${appHome()}/vibest.json`);
  const config = text === null ? {} : JSON.parse(text);
  return config.home ?? `${home()}/.vibest`;
};
var server = async () => {
  const home = await vibestHome();
  const text = await readTextFile(`${home}/vibestd.json`);
  return text === null || text.trim() === "" ? null : JSON.parse(text).http ?? null;
};
var call = async (id, ...args) => {
  const d = await server();
  if (!d)
    throw new Error("vibestd is not running");
  const { path, init } = requestFor(auth(d), id, ...args);
  const { status, text } = await httpClient(() => net.connect("127.0.0.1", d.port)).send(path, init);
  if (status < 200 || status > 299)
    throw refusalFrom(status, text.startsWith("{") ? JSON.parse(text) : text === "" ? null : { message: text });
  const reply = text === "" ? null : JSON.parse(text);
  return reply;
};
var addProject = async (directory, environmentId) => (await call("project.add", {
  payload: { directory },
  ...environmentId !== undefined && { environmentId }
}))?.projectId ?? null;
var listDirectory = async (environmentId, directory) => call("fs.directory.list", {
  environmentId,
  ...directory !== undefined && { query: { directory } }
});
var listProjectSuggestions = async (environmentId) => (await call("project.suggestion.list", { environmentId }))?.data ?? [];
var cloneProject = async (environmentId, payload, onProgress, cancelled = () => false) => {
  const d = await server();
  if (!d)
    throw new Error("vibestd is not running");
  const { path, init } = requestFor(auth(d), "project.clone", { environmentId, payload });
  const socket = await httpClient(() => net.connect("127.0.0.1", d.port)).open(path, init);
  const sse = new SseResponse;
  try {
    for (let bytes = await socket.read();bytes !== null; bytes = await socket.read()) {
      if (cancelled())
        throw new Error("Clone cancelled");
      const blocks = sse.blocks(bytes);
      for (const block of blocks) {
        const parsed = decodeCloneBlock(block);
        if (parsed === null)
          continue;
        if (parsed.kind === "failure")
          throw new Error(parsed.message);
        if (parsed.kind === "progress") {
          onProgress(parsed.line);
          continue;
        }
        return { projectId: parsed.projectId, directory: parsed.directory };
      }
    }
  } finally {
    socket.close();
  }
  if (sse.status !== 200) {
    const raw = sse.errorText();
    throw refusalFrom(sse.status, raw.startsWith("{") ? JSON.parse(raw) : raw.trim() === "" ? null : { message: raw.trim() });
  }
  throw new Error("Clone ended unexpectedly.");
};
var sessionTerminals = () => new Map(terminals().flatMap((t) => t.labels?.["vibest.session"] ? [[t.labels["vibest.session"], t.address]] : []));
class SharedVibestState {
  raw = "";
  value = viewOf("", CONNECTING);
  listsRaw = "";
  lists = [];
  issuesRaw = "";
  issueList = [];
  repliesRaw = "";
  replyList = [];
  get listed() {
    const raw = String(shared3(STATE) ?? "");
    if (raw !== this.raw) {
      this.raw = raw;
      this.value = leadingInHc(withRemoteHelpers(viewOf(raw, CONNECTING)));
    }
    return this.value;
  }
  get state() {
    return placed(this.listed, sessionTerminals());
  }
  get harnesses() {
    const raw = String(shared3(HARNESSES) ?? "");
    if (raw !== this.listsRaw) {
      this.listsRaw = raw;
      this.lists = harnessListsOf(raw);
    }
    return this.lists;
  }
  get issues() {
    const raw = String(shared3(ISSUES) ?? "");
    if (raw !== this.issuesRaw) {
      this.issuesRaw = raw;
      this.issueList = issuesOf(raw);
    }
    return this.issueList;
  }
  get replies() {
    const raw = String(shared3(REPLIES) ?? "");
    if (raw !== this.repliesRaw) {
      this.repliesRaw = raw;
      this.replyList = repliesOf(raw);
    }
    return this.replyList;
  }
}

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
var startRequest = () => {
  const page = mainPage();
  return page && "places" in page ? page : null;
};
var hubPage = () => HUB_PAGES.find((page) => page === shared4(SIGNAL.hubPage)) ?? null;
var projectHomeKey = () => findNode(liveLayout(), MAIN)?.active === PROJECT_HOME ? viewState.recentProjects.get()[0] ?? null : null;
var projectPageKey = () => mainPage()?.key ?? projectHomeKey();
var pagePlace = (groups) => {
  const start = startRequest();
  if (start)
    return startPlace(start);
  const key = projectHomeKey();
  const group = key === null ? undefined : groups().find((g) => g.key === key);
  if (!group)
    return;
  const places = startPlaces(group);
  return places.find((p) => p.environmentId === shared4(SIGNAL.homeEnvironment)) ?? places[0];
};
var selected = (groups) => {
  const key = projectPageKey();
  if (key !== null) {
    const group = groups.find((g) => g.key === key);
    return group ? { group, top: heldSession(groups)?.session ?? null } : null;
  }
  const f = activeFocus();
  const tab = f?.tab;
  const drawn = new Set([
    ...panes().flatMap((p) => p.tab === tab && p.terminal ? [p.terminal] : []),
    ...((f?.pane) ? [f.terminal, f.shown] : []).filter((t) => Boolean(t))
  ]);
  const space = spaces2().find((s) => s.active);
  const place = space === undefined || isProjectTab(tab) ? null : placeOfSpace(groups, space);
  return resolveSelection(groups, drawn) ?? (place && { ...place, top: null });
};
var feed = new SharedVibestState;
var memberKeyOf = (member) => `${member.environmentId}:${member.project.project.projectId}`;
var panelProject = (state = feed.state) => {
  const groups = projectGroups2(state);
  const chosen = selected(groups) ?? lastSelection(groups, viewState.recentProjects.get(), readProjectTabs());
  const fallback = pagePlace(() => groups)?.environmentId ?? (checking() ? null : focusedVibestSession(groups, state.sessions, panes())?.session.session.environmentId);
  const member = chosen?.member ?? activeProjectMember(chosen?.group, chosen?.top ?? null, fallback);
  return { chosen, member, key: member ? memberKeyOf(member) : "", groups, sessions: state.sessions };
};

// packages/state/src/project-mark.ts
var PROJECT_COLORS = [
  { name: "Teal", color: "#22a99a" },
  { name: "Orange", color: "#e3814f" },
  { name: "Blue", color: "#5b8def" },
  { name: "Violet", color: "#8b7cf6" },
  { name: "Green", color: "#3fae6a" },
  { name: "Pink", color: "#d9649a" }
];
var COLORS = PROJECT_COLORS.map((entry) => entry.color);
var WORD = /[\p{L}\p{N}]+/gu;
var ONE_GLYPH = /^[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
var monogram = (name) => {
  const words = name.normalize("NFKC").match(WORD) ?? [];
  const glyphs = [...words[0] ?? ""];
  const [first] = glyphs;
  if (first === undefined)
    return "PR";
  if (ONE_GLYPH.test(first))
    return first;
  const second = words.length > 1 ? [...words.at(-1) ?? ""][0] : glyphs.at(-1);
  return `${first}${second ?? first}`.toUpperCase();
};
var projectMark = (name) => {
  const seed = name.normalize("NFKC").trim().toLowerCase();
  const index = [...seed].reduce((n, glyph) => (n * 31 + (glyph.codePointAt(0) ?? 0)) % COLORS.length, 0);
  const color = COLORS[index] ?? "#5b8def";
  return { text: monogram(name), color, fill: `${color}24` };
};
var chosenMark = (name, choice) => {
  const made = projectMark(name);
  const color = choice?.color ?? made.color;
  return { text: choice?.text || made.text, color, fill: `${color}24` };
};
var FAVICONS = [
  "favicon.svg",
  "favicon.ico",
  "favicon.png",
  "public/favicon.svg",
  "public/favicon.ico",
  "public/favicon.png",
  "app/favicon.ico",
  "app/favicon.png",
  "app/icon.svg",
  "app/icon.png",
  "app/icon.ico",
  "src/favicon.ico",
  "src/favicon.svg",
  "src/app/favicon.ico",
  "src/app/icon.svg",
  "src/app/icon.png",
  "assets/icon.svg",
  "assets/icon.png",
  "assets/logo.svg",
  "assets/logo.png",
  ".idea/icon.svg",
  "web/favicon.png"
];

// apps/vibest-herdr-app-layout/src/shared/project-tile.ts
import { appHome as appHome2, exec } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex2 } from "gpui-base";
import { div as div2, image as image2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div, image, svg } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/icons.ts
var THINGS = {
  vibest: { label: "Vibest", mark: "marks/vibest.svg", tile: "#000000", ink: "#ffffff", full: true },
  issue: { label: "Issue", mark: "marks/issue.svg", tile: "#2563eb", ink: "#ffffff" },
  attention: { label: "Attention", mark: "marks/attention.svg", tile: "#ea580c", ink: "#ffffff" },
  automation: { label: "Automation", mark: "marks/automation.svg", tile: "#4f46e5", ink: "#ffffff" },
  notes: { label: "Notes", mark: "marks/notes.svg", tile: "#b7791f", ink: "#ffffff" },
  memory: { label: "Memory", mark: "marks/memory.svg", tile: "#db2777", ink: "#ffffff" },
  artifact: { label: "Artifact", mark: "marks/artifact.svg", tile: "#0d9488", ink: "#ffffff" },
  changes: { label: "Changes", mark: "marks/changes.svg", tile: "#16a34a", ink: "#ffffff" },
  page: { label: "Page", mark: "marks/page.svg", tile: "#0284c7", ink: "#ffffff" },
  picture: { label: "Picture", mark: "marks/picture.svg", tile: "#9333ea", ink: "#ffffff" },
  folder: { label: "Folder", mark: "marks/folder.svg", tile: "#64748b", ink: "#ffffff" },
  file: { label: "File", mark: "marks/file.svg", tile: "#64748b", ink: "#ffffff" },
  machine: { label: "Computer", mark: "marks/machine.svg", tile: "#334155", ink: "#ffffff" },
  chat: { label: "Session", mark: "marks/chat.svg", tile: "#0f766e", ink: "#ffffff" },
  terminal: { label: "Terminal", mark: "marks/terminal.svg", tile: "#1f1f1f", ink: "#ffffff" },
  claude: {
    label: "Claude Code",
    mark: "marks/claude.svg",
    tile: "#d97757",
    ink: "#ffffff",
    commands: ["claude-code", "claude-code/cli.js"]
  },
  codex: { label: "Codex", mark: "marks/codex.svg", tile: "#000000", ink: "#ffffff" },
  grok: { label: "Grok Build", mark: "marks/grok.svg", tile: "#000000", ink: "#ffffff", commands: ["grok-build"] },
  pi: { label: "Pi", mark: "marks/pi.svg", tile: "#000000", ink: "#ffffff", commands: ["pi-coding-agent/dist/cli.js"] },
  opencode: { label: "OpenCode", mark: "marks/opencode.svg", tile: "#000000", ink: "#ffffff" },
  antigravity: {
    label: "Antigravity",
    mark: "marks/antigravity.svg",
    tile: "#3186ff",
    ink: "#ffffff",
    commands: ["agy"]
  },
  gemini: { label: "Gemini CLI", mark: "marks/gemini.svg", tile: "#4893fc", ink: "#ffffff" },
  amp: { label: "Amp", mark: "marks/amp.svg", tile: "#f34e3f", ink: "#ffffff" },
  goose: { label: "Goose", mark: "marks/goose.svg", tile: "#000000", ink: "#ffffff" },
  kimi: {
    label: "Kimi",
    mark: "marks/kimi.svg",
    tile: "#1783ff",
    ink: "#ffffff",
    commands: ["kimi-code", "kimicodecli"]
  },
  copilot: {
    label: "Copilot",
    mark: "marks/copilot.svg",
    tile: "#000000",
    ink: "#ffffff",
    commands: ["github-copilot"]
  },
  cursor: {
    label: "Cursor",
    mark: "marks/cursor.svg",
    tile: "#000000",
    ink: "#ffffff",
    commands: ["agent", "cursor-agent"]
  },
  kiro: { label: "Kiro", mark: "marks/kiro.svg", tile: "#9046ff", ink: "#ffffff", commands: ["kiro-cli"] },
  qoder: { label: "Qoder", mark: "marks/qoder.svg", tile: "#000000", ink: "#ffffff", commands: ["qodercli"] },
  crush: { label: "Crush", mark: "marks/crush.svg", tile: "#ff388b", ink: "#ffffff" },
  shell: {
    label: "Shell",
    mark: "marks/shell.svg",
    tile: "#1f1f1f",
    ink: "#4ade80",
    commands: [
      "zsh",
      "bash",
      "fish",
      "sh",
      "dash",
      "nu",
      "pwsh",
      "powershell",
      "cmd",
      "elvish",
      "xonsh",
      "tcsh",
      "csh",
      "ksh",
      "ion"
    ]
  },
  agent: { label: "Agent", mark: "marks/agent.svg", tile: "#64748b", ink: "#ffffff" },
  markdown: { label: "Markdown", mark: "marks/markdown.svg", tile: "#000000", ink: "#ffffff" },
  html: { label: "HTML", mark: "marks/html.svg", tile: "#e34f26", ink: "#ffffff" },
  css: { label: "CSS", mark: "marks/css.svg", tile: "#ffffff", ink: "#663399", full: true },
  typescript: { label: "TypeScript", mark: "programs/tsc.svg", tile: "#ffffff", ink: "#3178c6", full: true },
  javascript: { label: "JavaScript", mark: "marks/javascript.svg", tile: "#000000", ink: "#f7df1e", full: true },
  json: { label: "JSON", mark: "marks/json.svg", tile: "#000000", ink: "#ffffff" },
  python: { label: "Python", mark: "programs/python.svg", tile: "#3776ab", ink: "#ffffff" },
  rust: { label: "Rust", mark: "programs/cargo.svg", tile: "#000000", ink: "#ffffff" },
  go: { label: "Go", mark: "programs/go.svg", tile: "#00add8", ink: "#ffffff" },
  swift: { label: "Swift", mark: "programs/swift.svg", tile: "#f05138", ink: "#ffffff" },
  bash: { label: "Shell script", mark: "marks/bash.svg", tile: "#293137", ink: "#ffffff" },
  docker: { label: "Docker", mark: "programs/docker.svg", tile: "#2496ed", ink: "#ffffff" },
  ruby: { label: "Ruby", mark: "programs/ruby.svg", tile: "#cc342d", ink: "#ffffff" },
  zig: { label: "Zig", mark: "programs/zig.svg", tile: "#f7a41d", ink: "#ffffff" },
  java: { label: "Java", mark: "programs/java.svg", tile: "#1c1d21", ink: "#ffffff" },
  kotlin: { label: "Kotlin", mark: "programs/kotlin.svg", tile: "#7f52ff", ink: "#ffffff" },
  dart: { label: "Dart", mark: "programs/dart.svg", tile: "#0175c2", ink: "#ffffff" },
  php: { label: "PHP", mark: "programs/php.svg", tile: "#777bb4", ink: "#ffffff" },
  lua: { label: "Lua", mark: "programs/lua.svg", tile: "#1c1d21", ink: "#ffffff" },
  perl: { label: "Perl", mark: "programs/perl.svg", tile: "#0073a1", ink: "#ffffff" },
  scala: { label: "Scala", mark: "programs/scala.svg", tile: "#dc322f", ink: "#ffffff" },
  julia: { label: "Julia", mark: "programs/julia.svg", tile: "#9558b2", ink: "#ffffff" },
  ocaml: { label: "OCaml", mark: "programs/ocaml.svg", tile: "#ec6813", ink: "#ffffff" },
  elixir: { label: "Elixir", mark: "programs/iex.svg", tile: "#4b275f", ink: "#ffffff" },
  erlang: { label: "Erlang", mark: "programs/erl.svg", tile: "#a90533", ink: "#ffffff" },
  haskell: { label: "Haskell", mark: "programs/ghci.svg", tile: "#5d4f85", ink: "#ffffff" },
  r: { label: "R", mark: "programs/r.svg", tile: "#276dc3", ink: "#ffffff" },
  nix: { label: "Nix", mark: "programs/nix.svg", tile: "#5277c3", ink: "#ffffff" },
  astro: { label: "Astro", mark: "programs/astro.svg", tile: "#bc52ee", ink: "#ffffff" },
  "pull-request-open": { label: "Pull request", mark: "marks/pull-request-open.svg", tile: "#1f883d", ink: "#ffffff" },
  "pull-request-draft": {
    label: "Draft pull request",
    mark: "marks/pull-request-draft.svg",
    tile: "#59636e",
    ink: "#ffffff"
  },
  "pull-request-merged": {
    label: "Merged pull request",
    mark: "marks/pull-request-merged.svg",
    tile: "#8250df",
    ink: "#ffffff"
  },
  "pull-request-closed": {
    label: "Closed pull request",
    mark: "marks/pull-request-closed.svg",
    tile: "#cf222e",
    ink: "#ffffff"
  },
  "github-issue-open": { label: "GitHub issue", mark: "marks/github-issue-open.svg", tile: "#1f883d", ink: "#ffffff" },
  "github-issue-closed": {
    label: "Closed GitHub issue",
    mark: "marks/github-issue-closed.svg",
    tile: "#8250df",
    ink: "#ffffff"
  }
};
var HARNESSES2 = [
  "claude",
  "codex",
  "grok",
  "pi",
  "opencode",
  "antigravity",
  "gemini",
  "amp",
  "goose",
  "kimi",
  "copilot",
  "cursor",
  "kiro",
  "qoder",
  "crush",
  "shell"
];
var FILE_NAMES = new Map([
  [".zshrc", "bash"],
  [".zprofile", "bash"],
  [".zshenv", "bash"],
  [".bashrc", "bash"],
  [".bash_profile", "bash"],
  [".profile", "bash"],
  ["dockerfile", "docker"]
]);
var FILE_EXTENSIONS = new Map([
  ["png", "picture"],
  ["jpg", "picture"],
  ["jpeg", "picture"],
  ["gif", "picture"],
  ["webp", "picture"],
  ["svg", "picture"],
  ["md", "markdown"],
  ["markdown", "markdown"],
  ["mdx", "markdown"],
  ["html", "html"],
  ["htm", "html"],
  ["css", "css"],
  ["scss", "css"],
  ["sass", "css"],
  ["less", "css"],
  ["ts", "typescript"],
  ["tsx", "typescript"],
  ["mts", "typescript"],
  ["cts", "typescript"],
  ["js", "javascript"],
  ["jsx", "javascript"],
  ["mjs", "javascript"],
  ["cjs", "javascript"],
  ["json", "json"],
  ["jsonc", "json"],
  ["json5", "json"],
  ["py", "python"],
  ["pyi", "python"],
  ["rs", "rust"],
  ["go", "go"],
  ["swift", "swift"],
  ["sh", "bash"],
  ["zsh", "bash"],
  ["bash", "bash"],
  ["fish", "bash"],
  ["rb", "ruby"],
  ["zig", "zig"],
  ["java", "java"],
  ["kt", "kotlin"],
  ["kts", "kotlin"],
  ["dart", "dart"],
  ["php", "php"],
  ["lua", "lua"],
  ["pl", "perl"],
  ["pm", "perl"],
  ["scala", "scala"],
  ["jl", "julia"],
  ["ml", "ocaml"],
  ["mli", "ocaml"],
  ["ex", "elixir"],
  ["exs", "elixir"],
  ["erl", "erlang"],
  ["hrl", "erlang"],
  ["hs", "haskell"],
  ["r", "r"],
  ["nix", "nix"],
  ["astro", "astro"]
]);

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
var RADIUS_RATIO = 0.28;
var TILE_SM = 18;
var tileRadius = (size) => Math.round(size * RADIUS_RATIO);
var tile = (size, fill, content) => {
  const radius = tileRadius(size);
  return h_flex().relative().size(size).flex_none().items_center().justify_center().rounded(radius).bg(fill).border(1).border_color("#0000001f").shadow_xs().child(content).child(div().absolute().top(0).left(0).right(0).h(size / 2).rounded_t(radius - 1).bg("#ffffff2e"));
};

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
var SIDEBAR_TILE = 18;
var TILE = SIDEBAR_TILE;
var LETTERS = 0.46;
var BADGE = 10;
var badged = (size, body, badge, ring, name) => div2().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div2().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));
var appTile = (mark, picture, badge, ring, name, size = TILE) => badged(size, picture === null ? tile(size, mark.color, div2().text_size(size * LETTERS).font_semibold().text_color("#ffffff").child(mark.text)) : tile(size, "#ffffff", image2(picture).size(size - 2).rounded(tileRadius(size) - 1)), badge, ring, name);

// apps/vibest-herdr-app-layout/src/shared/project-tile.ts
var ICONS = "cache/vibest-icons";
var COPY_FIRST = 'to=$1; shift; for f in "$@"; do [ -f "$f" ] || continue; ext=${f##*.}; mkdir -p "${to%/*}"; cmp -s "$f" "$to.$ext" || cp "$f" "$to.$ext"; printf %s "$ext"; exit 0; done';
var favicon = async (directory) => {
  const name = `${ICONS}/${directory.replaceAll(/[^A-Za-z0-9]+/g, "_")}`;
  const candidates = FAVICONS.map((file) => `${directory}/${file}`);
  const copied = await exec("sh", ["-c", COPY_FIRST, "favicon", `${appHome2()}/${name}`, ...candidates]);
  return copied.stdout ? `${name}.${copied.stdout}` : null;
};
var localDirectory = (g) => g.members.find((m) => m.machine === null)?.project.project.directory ?? null;

class ProjectTiles {
  cx;
  favicons = new Map;
  constructor(cx) {
    this.cx = cx;
  }
  favicon(g) {
    const directory = localDirectory(g);
    return directory === null ? null : this.favicons.get(directory) ?? null;
  }
  find(groups) {
    for (const g of groups) {
      const directory = localDirectory(g);
      if (directory === null || this.favicons.has(directory))
        continue;
      this.favicons.set(directory, null);
      this.cx.spawn(async (task) => {
        const found = await favicon(directory).catch(() => null);
        if (found === null)
          return;
        this.favicons.set(directory, found);
        task.notify();
      });
    }
  }
  tile(g, badge, ring, status, size) {
    const choice = viewState.projectMarks.get()[g.key];
    const mark = chosenMark(g.name, choice);
    return appTile(mark, choice ? null : this.favicon(g), badge, ring, status, size);
  }
}

// packages/state/src/project-page.ts
var projectTargetOn = (group, wanted, environmentId) => {
  const restored = wanted !== null && wanted.environmentId === environmentId ? group.sessions.find((s) => sameSession(s.session, wanted) && s.address !== null) : undefined;
  const liveTops = group.tops.filter((s) => s.session.environmentId === environmentId && s.address !== null);
  return { session: restored ?? mainSession(liveTops), environmentId, fresh: false };
};

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import {
  checking as checking2,
  hc,
  notify,
  openOverlay as openOverlay2,
  panes as panes2,
  run as run2,
  setShared as setShared7,
  shared as shared9,
  spaces as spaces4
} from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
import { div as div3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var oneLine = (text) => div3().min_w(0).truncate().child(text);

// apps/vibest-herdr-app-layout/src/shared/first-start-now.ts
import { machines, shared as shared5, spaces as spaces3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared as setShared4, shared as shared6 } from "herdr";
var OPEN_MENU_KEY = SIGNAL.openMenu;

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared as setShared5, shared as shared7 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/panel-focus-state.ts
var parsePanelFocus = (raw) => {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{"))
    return {};
  try {
    const parsed = JSON.parse(trimmed);
    if (!parsed || Array.isArray(parsed))
      return {};
    const out = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (value === true)
        out[key] = true;
    }
    return out;
  } catch {
    return {};
  }
};
var keepsPanelFocus = (mode) => panelVisibility(mode)[RIGHT_PANEL];
var anyPanelFocused = (map) => Object.values(map).some(Boolean);

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared7(FOCUS_KEY) ?? ""));
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared5(FOCUS_KEY, "");
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared8, window as window2 } from "herdr";
var hasRepository = (key, member) => hasRepositories(member ?? panelProject().groups.flatMap((group) => group.members).find((each) => memberKeyOf(each) === key) ?? null);
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch, () => hasRepository(key)));
};
var setPanelMode = (mode) => {
  if (!keepsPanelFocus(mode))
    clearPanelFocus();
  const root = liveLayout();
  for (const [id, visible] of Object.entries(panelVisibility(mode))) {
    if (Boolean(findNode(root, id)?.hidden) === visible)
      run(visible ? "layout.show" : "layout.hide", { id });
  }
};

// apps/vibest-herdr-app-layout/src/shared/harness-visual.ts
var HARNESS_INDEX = new Map;
for (const id of HARNESSES2) {
  const entry = THINGS[id];
  HARNESS_INDEX.set(id.toLowerCase(), id);
  for (const command of entry.commands ?? [])
    HARNESS_INDEX.set(command.toLowerCase(), id);
}

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var TITLE = 16;
var BODY = 14;
var META = 12;
var BODY_LINE = "20px";

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/chosen-color.ts
var DESTRUCTIVE_LIGHT = "#c10007";
var DESTRUCTIVE_DARK = "#ff6467";
var PRESSED_LIGHT = "#00000010";
var PRESSED_DARK = "#ffffff0d";
var DIALOG_FOOTER_BG_LIGHT = "#00000007";
var DIALOG_FOOTER_BG_DARK = "#ffffff07";
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var chosenColor = (background, selected, light) => {
  if (selected.toLowerCase() !== background.toLowerCase())
    return selected;
  return light ? "#0000000f" : "#ffffff14";
};
var destructiveColor = (t) => isLight(t) ? DESTRUCTIVE_LIGHT : DESTRUCTIVE_DARK;
var pressedColor = (t) => isLight(t) ? PRESSED_LIGHT : PRESSED_DARK;
var dialogFooterBg = (t) => isLight(t) ? DIALOG_FOOTER_BG_LIGHT : DIALOG_FOOTER_BG_DARK;

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
var THEME_COLORS = [
  "background",
  "surface",
  "canvas",
  "chrome",
  "popover",
  "raised",
  "hover",
  "selected",
  "border",
  "input",
  "foreground",
  "muted",
  "dim",
  "accent",
  "accent_foreground",
  "solid",
  "solid_foreground",
  "selection",
  "working",
  "blocked",
  "done",
  "idle",
  "unknown",
  "ansi0",
  "ansi1",
  "ansi2",
  "ansi3",
  "ansi4",
  "ansi5",
  "ansi6",
  "ansi7",
  "ansi8",
  "ansi9",
  "ansi10",
  "ansi11",
  "ansi12",
  "ansi13",
  "ansi14",
  "ansi15"
];
var isTheme = (colors) => THEME_COLORS.every((key) => colors[key] !== undefined);
var isColor = (value) => value.startsWith("#");
var themeColors = () => {
  const colors = {};
  for (const [key, value] of Object.entries(theme())) {
    if (isColor(value))
      colors[key] = value;
  }
  for (const key of THEME_COLORS)
    colors[key] ??= colors["foreground"] ?? "#808080";
  if (!isTheme(colors))
    throw new Error("unreachable: every theme color was filled");
  return { ...colors, selected: chosenColor(colors.background, colors.selected, isLight(colors)) };
};

// apps/vibest-herdr-app-layout/src/shared/metrics.ts
var EDGE = 6;
var CARD_BORDER = 1;
var BAR_TOP = EDGE + CARD_BORDER + EDGE;
var PANE_INSET = 4;
var ROW_X = 8;
var ROW_Y = 4;
var PANE_TEXT_X = PANE_INSET + ROW_X;
var PANE_TEXT_Y = PANE_INSET + ROW_Y;
var LIGHTS_INSET = 76 - EDGE;

// apps/vibest-herdr-app-layout/src/shared/tokens.ts
var RADIUS = 8;
var RADIUS_SMALL = 4;
var MENU_ITEM_RADIUS = 6;
var CARD_RADIUS = 10;
var CLEAR = "#00000000";
var CONTROL_INSET_X = 8;
var BUTTON_SM_PAD_X = 10;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var ROW_HEIGHT = 24;
var BUTTON_SM_HEIGHT = 28;
var BUTTON_HEIGHT = 32;
var BUTTON_ICON_SM = 28;
var MENU_ROW_H = 28;
var MENU_PAD = 4;
var DIALOG_PAD = 24;
var DIALOG_HEADER_PAD_B = 12;
var DIALOG_FOOTER_PAD_X = DIALOG_PAD;
var DIALOG_FOOTER_PAD_Y = 16;
var DIALOG_FOOTER_GAP = INLINE_GAP;
var DIALOG_FOOTER_RADIUS = RADIUS - 1;
var DISABLED_OPACITY = 0.64;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};
var hoverFill = (t) => t.border.length === 7 ? `${t.border}80` : t.border;

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var RECENT_KEEP = 8;
var FOCUS_TRIES = 30;
var FOCUS_MS = 100;
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
var sessionTab = (s) => `${TAB_PREFIX}${s.session.sessionId}`;
var leaveFullPanel = () => {
  if (panelMode(liveLayout()) === "panel")
    setPanelMode("chat");
};
var showSession = (s, project) => {
  const terminal = s.address;
  if (terminal === null)
    return false;
  leaveFullPanel();
  showStart(null);
  if (project?.key) {
    remember(project.key);
    recordActivatedProjectTab(project.key, sessionTabEntryFrom(s));
  }
  const pane = paneOf(terminal);
  const peek = opensByPeek(pane, pane === undefined ? undefined : spaceOfTab(pane.tab)?.id, {
    sessionId: s.session.sessionId,
    projectId: s.session.projectId,
    parent: s.parent
  });
  run2(peek ? "terminal.peek" : "pane.focus", { terminal });
  return true;
};
var START = SIGNAL.starting;
var activeTab = (allSpaces) => allSpaces.find((s) => s.active)?.tabs.find((t) => t.active)?.id ?? null;
var VIEW_CHILD = new Map([
  ["project", "project-view"],
  ["space", "space-view"],
  ["hub", "hub-view"],
  ["first", "first-view"]
]);
var leaveHub = () => {
  if (shared9(SIGNAL.startAsked))
    setShared7(SIGNAL.startAsked, null);
  if (hubPage() !== null)
    setShared7(SIGNAL.hubPage, null);
};
var setStart = (page) => setShared7(START, page ? JSON.stringify(page) : null);
var showStart = (request) => {
  clearPanelFocus();
  leaveHub();
  setStart(request);
  run2("layout.select", { stack: MAIN, child: request ? "start" : "terminals" });
};
var paneOf = (terminal) => panes2().find((p) => p.terminal === terminal);
var spaceOfTab = (tab) => spaces4().find((s) => s.tabs.some((t) => t.id === tab));
var placed2 = (pane, s, space = spaceOfTab(pane.tab)) => local(space?.id ?? "") === projectSpace(s.session.projectId) && local(pane.tab) === sessionTab(s);
var place = (terminal, s) => {
  hc(["label", terminal, `herdr.space=${projectSpace(s.session.projectId)}`, `herdr.tab=${sessionTab(s)}`]).catch(() => {
    return;
  });
};
var moveIntoProject = (terminal, s, cx, tries = FOCUS_TRIES, sent) => {
  const pane = paneOf(terminal);
  if (pane === undefined)
    return place(terminal, s);
  const space = spaceOfTab(pane.tab);
  if (!space || placed2(pane, s, space))
    return;
  const [command, args] = moveCommand(space, terminal);
  if (command !== sent)
    run2(command, args);
  if (tries > 0)
    cx.timer.after(FOCUS_MS, (next) => moveIntoProject(terminal, s, next, tries - 1, command));
};
var focusWhenShown = (terminal, s, cx, tries = FOCUS_TRIES) => {
  const pane = paneOf(terminal);
  if (pane && (s === null || placed2(pane, s))) {
    run2("pane.focus", { terminal });
    return;
  }
  if (tries > 0)
    cx.timer.after(FOCUS_MS, (next) => focusWhenShown(terminal, s, next, tries - 1));
};
var showMain = (terminal, group, s, cx) => {
  showStart(null);
  recordActivatedProjectTab(group.key, sessionTabEntryFrom(s));
  moveIntoProject(terminal, s, cx);
  focusWhenShown(terminal, s, cx);
};
var rememberPlace = (key) => {
  const places = viewState.recentPlaces.get();
  if (places[0] !== key)
    viewState.recentPlaces.set([key, ...places.filter((k) => k !== key)].slice(0, RECENT_KEEP));
};
var remember = (key) => {
  leaveHub();
  viewState.recentProjects.set([key, ...viewState.recentProjects.get().filter((k) => k !== key)].slice(0, RECENT_KEEP));
  rememberPlace(key);
};
var openTop = (group, top, cx) => {
  remember(group.key);
  if (top.address === null)
    return;
  leaveFullPanel();
  showMain(top.address, group, top, cx);
};
var newTop = (group, fresh, environmentId = group.members[0].environmentId, task, behindPopup = false) => {
  const panelKey = memberKeyOf(group.members[0]);
  if (group.sessions.length === 0 && !(panelKey in viewState.panels.get()))
    updatePanel({ active: "agents" }, panelKey);
  remember(group.key);
  showStart({
    key: group.key,
    label: group.label,
    fresh,
    places: startPlaces(group),
    environmentId,
    launched: null,
    originTab: activeTab(spaces4()),
    task,
    opened: behindPopup ? undefined : Math.random()
  });
};
var openSessionOrStart = (group, { session, environmentId, fresh }, cx) => {
  clearPanelFocus();
  if (session === null) {
    leaveFullPanel();
    newTop(group, fresh, environmentId);
  } else if (session.parent === null && group.tops.includes(session))
    openTop(group, session, cx);
  else
    showSession(session, group);
};
var openProjectOn = (group, environmentId, cx) => openSessionOrStart(group, projectTargetOn(group, lastActiveProjectTab(readProjectTabs(), group.key, environmentId), environmentId), cx);

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/host-menu.ts
import { ScrollHandle } from "gpui-base";

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/hosts.ts
var hostRank = (host) => host.isLocal ? 0 : host.offline === null ? 1 : 2;
var compareName = (a, b) => {
  const lower = a.toLowerCase().localeCompare(b.toLowerCase());
  return lower !== 0 ? lower : a.localeCompare(b);
};
var orderHosts = (hosts) => [...hosts].sort((a, b) => hostRank(a) - hostRank(b) || compareName(a.label, b.label));
var reachableHostIds = (hosts) => hosts.flatMap((host) => host.offline === null ? [host.environmentId] : []);
var initialHostMark = (hosts, selectedHostId) => {
  const reachable = hosts.filter((host) => host.offline === null);
  if (reachable.some((host) => host.environmentId === selectedHostId))
    return selectedHostId;
  return reachable[0]?.environmentId ?? null;
};
var stepHostMark = (hosts, current, direction) => nextMenuHover(reachableHostIds(hosts), current, direction);
var edgeHostMark = (hosts, first) => {
  const ids = reachableHostIds(hosts);
  if (ids.length === 0)
    return null;
  return first ? ids[0] ?? null : ids.at(-1) ?? null;
};
var hostIndex = (hosts, hostId) => hostId === null ? -1 : hosts.findIndex((host) => host.environmentId === hostId);
var hostMenuKeyAction = (hosts, currentMark, event) => {
  if (event.key === "escape")
    return { kind: "close", focusTrigger: true };
  if (event.modifiers.control || event.modifiers.platform || event.modifiers.alt)
    return { kind: "ignore" };
  if (event.key === "down" || event.key === "up") {
    const next = stepHostMark(hosts, currentMark, event.key);
    return next === null ? { kind: "consume" } : { kind: "mark", hostId: next };
  }
  if (event.key === "home" || event.key === "end") {
    const next = edgeHostMark(hosts, event.key === "home");
    return next === null ? { kind: "consume" } : { kind: "mark", hostId: next };
  }
  if (event.key === "enter" || event.key === "space") {
    const host = hosts.find((entry) => entry.environmentId === currentMark && entry.offline === null);
    return host ? { kind: "pick", host } : { kind: "close", focusTrigger: false };
  }
  return { kind: "consume" };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/host-menu.ts
var HOST_MENU_CONTEXT = "VibestHostMenu";
var HOST_MENU_CLOSE_ACTION = "vibest-add-project.close-host-menu";

class HostMenu {
  buttonHandle;
  menuHandle;
  scroll;
  open = false;
  mark = null;
  pendingScroll = null;
  constructor(cx) {
    this.buttonHandle = cx.focus_handle();
    this.menuHandle = cx.focus_handle();
    this.scroll = ScrollHandle.new();
  }
  bindKeys(cx) {
    cx.bind_keys([
      { keystroke: "tab", action: HOST_MENU_CLOSE_ACTION, context: HOST_MENU_CONTEXT },
      { keystroke: "shift-tab", action: HOST_MENU_CLOSE_ACTION, context: HOST_MENU_CONTEXT }
    ]);
  }
  release() {
    this.buttonHandle.release();
    this.menuHandle.release();
    this.scroll.release();
  }
  reset() {
    this.open = false;
    this.mark = null;
    this.pendingScroll = null;
  }
  openWith(hosts, selectedHostId, disabled, cx) {
    if (disabled || hosts.length <= 1)
      return;
    this.open = true;
    this.mark = initialHostMark(hosts, selectedHostId);
    this.pendingScroll = this.mark;
    cx.notify();
  }
  close(cx) {
    if (!this.open && this.mark === null)
      return;
    this.reset();
    cx.notify();
  }
  hover(hostId, cx) {
    if (!this.open || hostId === null || this.mark === hostId)
      return;
    this.mark = hostId;
    cx.notify();
  }
  onButtonKeyDown(event, hosts, selectedHostId, disabled, cx) {
    if (disabled)
      return;
    if (event.key === "down" || event.key === "up") {
      cx.stop_propagation();
      this.openWith(hosts, selectedHostId, disabled, cx);
    }
  }
  onMenuKeyDown(event, hosts, onPick, cx) {
    if (!this.open)
      return;
    const action = hostMenuKeyAction(hosts, this.mark, event);
    if (action.kind === "ignore")
      return;
    cx.stop_propagation();
    if (action.kind === "close") {
      this.close(cx);
      if (action.focusTrigger)
        this.buttonHandle.focus();
      return;
    }
    if (action.kind === "mark") {
      this.mark = action.hostId;
      this.pendingScroll = action.hostId;
      cx.notify();
      return;
    }
    if (action.kind === "pick")
      onPick(action.host, cx);
  }
  sync(hosts) {
    if (hosts.length <= 1 && this.open)
      this.reset();
    if (this.pendingScroll !== null) {
      const idx = hostIndex(hosts, this.pendingScroll);
      if (idx >= 0)
        this.scroll.scroll_to_item(idx);
      this.pendingScroll = null;
    }
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/keys.ts
var PAGE_STEP = 10;
var stepDownKey = (listed, currentMark, opensAtKey) => {
  const rows = listRows(listed);
  if (rows.length === 0)
    return null;
  const at = currentMark === null ? -1 : rows.findIndex((r) => r.key === currentMark);
  if (at < 0)
    return rows[0].key;
  const cur = rows[at];
  const next = rows[at + 1];
  if (cur.kind === "likely" && next && next.kind !== "likely" && opensAtKey !== null) {
    const hit = rows.find((r) => r.key === opensAtKey);
    if (hit)
      return hit.key;
  }
  return next?.key ?? null;
};
var stepUpKey = (listed, currentMark) => {
  const rows = listRows(listed);
  const at = currentMark === null ? -1 : rows.findIndex((r) => r.key === currentMark);
  if (at <= 0)
    return "field";
  return rows[at - 1].key;
};
var edgeKey = (listed, first) => {
  const rows = listRows(listed);
  if (rows.length === 0)
    return null;
  return first ? rows[0].key : rows[rows.length - 1].key;
};
var pageKey = (listed, currentMark, down) => {
  const rows = listRows(listed);
  if (rows.length === 0)
    return null;
  const at = Math.max(0, currentMark === null ? -1 : rows.findIndex((r) => r.key === currentMark));
  const next = down ? Math.min(at + PAGE_STEP, rows.length - 1) : Math.max(0, at - PAGE_STEP);
  return rows[next].key;
};
var rightOutcome = (listed, currentMark) => {
  if (currentMark === null)
    return { kind: "none" };
  const rows = listRows(listed);
  const at = rows.findIndex((r) => r.key === currentMark);
  if (at < 0)
    return { kind: "none" };
  const row = rows[at];
  if (row.expanded === true) {
    const child = rows[at + 1];
    return child && child.depth > row.depth ? { kind: "mark", key: child.key } : { kind: "none" };
  }
  if (row.expanded === false)
    return { kind: "open", key: row.key };
  return { kind: "none" };
};
var leftOutcome = (listed, currentMark) => {
  if (currentMark === null)
    return { kind: "none" };
  const rows = listRows(listed);
  const at = rows.findIndex((r) => r.key === currentMark);
  if (at < 0)
    return { kind: "none" };
  const row = rows[at];
  if (row.kind !== "tree")
    return { kind: "none" };
  if (row.expanded === true)
    return { kind: "close", key: row.key };
  for (let i = at - 1;i >= 0; i--) {
    const cand = rows[i];
    if (cand.kind === "tree" && cand.depth < row.depth)
      return { kind: "mark", key: cand.key };
  }
  const parentKey = `${rowRoot(row.key)}${parentDir(rowPath(row.key))}`;
  if (rows.some((cand) => cand.key === parentKey))
    return { kind: "mark", key: parentKey };
  return { kind: "none" };
};
var enterOutcome = (listed, currentMark) => {
  const { action } = listed;
  if (!action)
    return { kind: "none" };
  if (action.enterActs)
    return { kind: "submit", action };
  const row = currentMark === null ? null : findListRow(listed, currentMark);
  if (!row || isLeafAction(row))
    return { kind: "none" };
  if (listed.kind === "find")
    return { kind: "reveal", path: row.path };
  if (row.expanded === false)
    return { kind: "open", key: row.key };
  return { kind: "none" };
};
var typeaheadKey = (listed, currentMark, query) => {
  const rows = listRows(listed);
  if (rows.length === 0 || query === "")
    return null;
  const at = currentMark === null ? -1 : rows.findIndex((r) => r.key === currentMark);
  const start = at < 0 ? 0 : [...query].length === 1 ? (at + 1) % rows.length : at;
  for (let offset = 0;offset < rows.length; offset++) {
    const row = rows[(start + offset) % rows.length];
    if (row.name.toLowerCase().startsWith(query))
      return row.key;
  }
  return null;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/view.ts
import { h_flex as h_flex6, Input, Popover as Popover2, v_flex as v_flex3 } from "gpui-base";
import { div as div7, svg as svg4 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex4, v_flex } from "gpui-base";
import { div as div4, svg as svg3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { h_flex as h_flex3 } from "gpui-base";
import { svg as svg2 } from "gpui-kit";
var CHROME_ICON = 16;
var INLINE_ICON = 14;
var icon = (name) => `mods/vibest-sidebar/${name}.svg`;
var makeIconButton = (t, id, name, label, action, size, radius, glyph, on) => button(id, label).size(size).flex_none().flex().items_center().justify_center().rounded(radius).when(on, (el) => el.bg(pressedColor(t))).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(glyph));
var iconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_SM, CARD_RADIUS, CHROME_ICON, on);

// apps/vibest-herdr-app-layout/src/shared/card.ts
var iconPlace = (sign) => h_flex4().w(CHROME_ICON).flex_none().items_center().justify_center().child(sign);
var chevron = (shown) => svg3(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();

// apps/vibest-herdr-app-layout/src/shared/dialog-footer.ts
import { h_flex as h_flex5 } from "gpui-base";
import { div as div5 } from "gpui-kit";
var dialogFooter = (t, { leading = [], trailing }) => h_flex5().flex_none().w_full().px(DIALOG_FOOTER_PAD_X).py(DIALOG_FOOTER_PAD_Y).gap(DIALOG_FOOTER_GAP).items_center().border_t(1).border_color(t.border).bg(dialogFooterBg(t)).rounded_b(DIALOG_FOOTER_RADIUS).when(leading.length === 0, (el) => el.justify_end().children(trailing)).when(leading.length > 0, (el) => el.children(leading).child(div5().flex_1().min_w(0)).children(trailing));
var dialogButton = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(BUTTON_HEIGHT).px(12).gap(INLINE_GAP).items_center().justify_center().rounded(CARD_RADIUS).flex_none().text_size(BODY).line_height(BODY_LINE).font_medium().when(primary, (el) => el.bg(t.solid).text_color(t.solid_foreground)).when(!primary, (el) => el.text_color(t.muted)).when(disabled, (el) => el.opacity(DISABLED_OPACITY)).when(!disabled, (el) => el.cursor_pointer().when(primary, (s) => s.hover((h) => h.opacity(0.9))).when(!primary, (s) => s.hover((h) => h.bg(t.hover).text_color(t.foreground))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/machine-icons.ts
var LOCAL = "local";
var machineKinds = () => viewState.machineKinds.get();
var ICONS2 = {
  server: "server",
  desktop: "monitor",
  linux: "machine-linux",
  cloud: "machine-cloud",
  laptop: "machine-laptop",
  "mac-mini": "machine-mac-mini",
  "mac-studio": "machine-mac-studio"
};
var chosenKinds = () => viewState.machineIcons.get();
var kindIcon = (kind) => icon(ICONS2[kind]);
var detectedKind = (machine) => {
  const name = machine ?? LOCAL;
  return machineKinds()[name] ?? (name === LOCAL ? "desktop" : "server");
};
var machineIcon = (machine) => kindIcon(chosenKinds()[machine ?? LOCAL] ?? detectedKind(machine));

// apps/vibest-herdr-app-layout/src/shared/menu.ts
import { Popover, v_flex as v_flex2 } from "gpui-base";
import { div as div6 } from "gpui-kit";
var menuSurface = (t, el) => el.role("menu").bg(t.popover).p(MENU_PAD).text_size(BODY);
var menuBox = (t, el) => menuSurface(t, el).rounded(CARD_RADIUS).border(1).border_color(t.border).shadow_lg();
var menuItem = (el) => el.h(MENU_ROW_H).px(CONTROL_INSET_X).gap(INLINE_GAP).rounded(MENU_ITEM_RADIUS).items_center();
var menuLabel = (text) => div6().flex_1().min_w(0).truncate().child(text);

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/view.ts
var TREE_INDENT = 16;
var CHEVRON_BOX = 16;
var ROW_PAD_X = 8;
var MARK_SLOT = 16;
var INPUT_HEIGHT = BUTTON_HEIGHT;
var HOST_MAX_W = 240;
var HOST_MENU_WIDTH = 280;
var HOST_MENU_MAX_H = 260;
var GO_MAX_W = 300;
var NOTE_PAD_L = ROW_PAD_X + CHEVRON_BOX + INLINE_GAP_TIGHT;
var noteLeft = (depth) => NOTE_PAD_L + depth * TREE_INDENT;
var hostChooser = (t, ui) => {
  if (ui.hosts.length <= 1)
    return null;
  const activeHost = ui.hosts.find((host) => host.environmentId === ui.hostId) ?? ui.hosts[0];
  const disabled = ui.cloning !== null;
  const trigger = button("chooser-host-trigger", controlName("Computer", activeHost.label)).disabled(disabled).h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).gap(INLINE_GAP_TIGHT).flex_none().items_center().rounded(CARD_RADIUS).max_w(HOST_MAX_W).text_size(BODY).font_medium().text_color(ui.hostMenuOpen ? t.foreground : t.muted).when(disabled, (el) => el.tab_stop(false).opacity(DISABLED_OPACITY)).when(!disabled, (el) => el.track_focus(ui.hostButtonHandle).cursor_pointer().when(ui.hostMenuOpen, (s) => s.bg(t.hover)).hover((s) => s.bg(t.hover).text_color(t.foreground)).focus((s) => s.bg(t.hover).text_color(t.foreground)).on_key_down((event, cx) => ui.onHostButtonKeyDown(event, cx))).child(svg4(machineIcon(activeHost.iconMachine)).size(INLINE_ICON).flex_none()).child(oneLine(activeHost.label).flex_initial().min_w(0)).child(svg4(icon("chevron-down")).size(INLINE_ICON).flex_none());
  if (disabled)
    return trigger;
  return Popover2.new("chooser-host-picker").anchor("top_right").open(ui.hostMenuOpen).track_focus(ui.hostMenuHandle).on_open_change((open, cx) => ui.onHostMenuOpenChange(open, cx)).trigger(trigger).when(ui.hostMenuOpen, (el) => el.content(hostMenu(t, ui)));
};
var hostMenu = (t, ui) => menuBox(t, v_flex3().id("chooser-host-menu").w(HOST_MENU_WIDTH).max_h(HOST_MENU_MAX_H).overflow_y_scroll().track_scroll(ui.hostMenuScroll)).track_focus(ui.hostMenuHandle).key_context(HOST_MENU_CONTEXT).on_action(HOST_MENU_CLOSE_ACTION, (_event, cx) => ui.onHostMenuClose(cx)).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_key_down((event, cx) => ui.onHostMenuKeyDown(event, cx)).children(ui.hosts.map((host) => {
  const selected = host.environmentId === ui.hostId;
  const enabled = host.offline === null;
  const active = enabled && ui.hostMenuMark === host.environmentId;
  return menuItem(h_flex6().id(`chooser-host-${host.environmentId}`)).w_full().role("menu_item").flex_none().text_color(enabled ? t.foreground : t.dim).when(active, (el) => el.bg(t.hover).aria_active_descendant()).when(selected && enabled, (el) => el.aria_selected(true)).when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)).on_hover((on, cx) => ui.onHoverHost(on ? host.environmentId : null, cx)).on_click((_e, cx) => {
    cx.stop_propagation();
    ui.onSelectHost(host, cx);
  })).child(svg4(machineIcon(host.iconMachine)).size(INLINE_ICON).flex_none().text_color(enabled ? t.muted : t.dim)).child(menuLabel(host.label)).when(host.offline !== null, (el) => el.child(div7().flex_none().text_size(META).text_color(t.dim).child(host.offline))).when(selected && enabled, (el) => el.child(iconPlace(svg4(icon("check")).size(INLINE_ICON).flex_none().text_color(t.foreground))));
}));
var header = (t, ui) => {
  const picker = hostChooser(t, ui);
  return h_flex6().flex_none().w_full().px(DIALOG_PAD).pt(DIALOG_PAD).pb(DIALOG_HEADER_PAD_B).gap(DIALOG_PAD).items_center().justify_between().child(h_flex6().h(BUTTON_SM_HEIGHT).flex_none().items_center().child(div7().text_size(TITLE).font_semibold().text_color(t.foreground).child("Add project"))).when(picker !== null, (el) => el.child(picker));
};
var inputLine = (t, ui) => {
  const showBack = ui.forceUrl && ui.cloning === null;
  return h_flex6().flex_none().w_full().px(DIALOG_PAD).gap(INLINE_GAP_TIGHT).items_center().when(showBack, (el) => el.child(iconButton(t, "folder-chooser-back", "chevron-left", "Back", (cx) => ui.onLeaveUrl(cx)).size(INPUT_HEIGHT).tooltip("Back"))).child(div7().flex_1().min_w(0).when(ui.cloning !== null, (el) => el.opacity(0.5)).child(Input.new(ui.field).accessibility_label("Repository, path or Git URL").w_full().h(INPUT_HEIGHT).px(12).rounded(CARD_RADIUS).border(1).border_color(t.input).text_size(BODY).text_color(t.foreground)));
};
var captionRow = (t, id, words) => h_flex6().id(id).w_full().flex_none().pl(noteLeft(0)).pr(ROW_PAD_X).py(4).child(div7().min_w(0).truncate().text_size(META).text_color(t.muted).child(words));
var quietRow = (t, id, words, danger = false) => div7().id(id).w_full().flex_none().pl(noteLeft(0)).pr(ROW_PAD_X).py(8).whitespace_normal().text_size(BODY).line_height(BODY_LINE).text_color(danger ? destructiveColor(t) : t.muted).child(words);
var dividerRow = (t, id) => div7().id(id).w_full().flex_none().py(6).child(div7().w_full().h(1).bg(t.border));
var trailingMark = (t, ui, row) => {
  if (row.mark === "repository") {
    return h_flex6().size(MARK_SLOT).flex_none().items_center().justify_center().tooltip("Git repository").child(svg4(icon("git-branch")).size(INLINE_ICON).flex_none().text_color(t.muted));
  }
  if (row.mark === "project") {
    const group = ui.projectGroupAt(row.path);
    const badge = group ? ui.tiles.tile(group, null, t.background, undefined, TILE_SM) : appTile(chosenMark(row.name, undefined), null, null, t.background, undefined, TILE_SM);
    return h_flex6().size(MARK_SLOT).flex_none().items_center().justify_center().tooltip("Already a project").child(badge);
  }
  return null;
};
var chooserRow = (t, ui, row) => {
  const selected = ui.mark === row.key;
  const mark = trailingMark(t, ui, row);
  const help = displayPath(row.path, ui.home);
  const lead = row.expanded !== null ? h_flex6().size(CHEVRON_BOX).flex_none().items_center().justify_center().child(chevron(row.expanded).text_color(t.muted)) : div7().size(CHEVRON_BOX).flex_none();
  return button(`chooser-row-${row.key}`, row.name).selected(selected).w_full().h(ROW_HEIGHT).flex_none().pl(ROW_PAD_X + row.depth * TREE_INDENT).pr(ROW_PAD_X).gap(INLINE_GAP_TIGHT).items_center().rounded(RADIUS).cursor_pointer().when(selected, (el) => el.bg(hoverFill(t))).hover((el) => el.bg(selected ? hoverFill(t) : t.hover)).tooltip(help).on_click((event, cx) => ui.onPressRow(row, event.click_count >= 2, cx)).child(lead).child(h_flex6().flex_1().min_w(0).items_center().gap(INLINE_GAP).child(oneLine(row.name).flex_initial().min_w(0).text_size(BODY).text_color(t.foreground)).when(row.sub !== null && row.sub !== "", (el) => el.child(oneLine(row.sub).flex_1().min_w(0).text_size(META).text_color(t.muted)))).when(mark !== null, (el) => el.child(mark));
};
var folderNoteRow = (t, ui, key, depth, note) => {
  const box = div7().id(`chooser-note-${key}`).w_full().flex_none().pl(noteLeft(depth)).pr(ROW_PAD_X).py(6);
  if (note.kind === "empty") {
    return box.whitespace_normal().text_size(META).text_color(t.muted).child("No folders in it");
  }
  if (note.kind === "reading") {
    const words = ui.isLocalMac ? "Reading… macOS may be asking you whether Vibest may read it." : "Reading…";
    return box.whitespace_normal().text_size(META).text_color(t.muted).child(words);
  }
  if (note.kind === "unreadable") {
    const lead = "Vibest may not read this folder.";
    if (!ui.isLocalMac) {
      return box.whitespace_normal().text_size(META).font_medium().text_color(destructiveColor(t)).child(lead);
    }
    return box.child(v_flex3().w_full().gap(2).child(div7().w_full().whitespace_normal().text_size(META).font_medium().text_color(destructiveColor(t)).child(lead)).child(div7().w_full().whitespace_normal().text_size(META).text_color(t.muted).child("Allow it in System Settings, Privacy & Security, Files and Folders.")));
  }
  return box.whitespace_normal().text_size(META).text_color(destructiveColor(t)).child(note.message);
};
var buildBody = (t, ui) => {
  const children = [];
  const childIndex = new Map;
  const push = (el, key) => {
    if (key !== undefined)
      childIndex.set(key, children.length);
    children.push(el);
  };
  if (ui.cloning !== null) {
    const headline = ui.cloning.targetDir !== null ? `Cloning into ${displayPath(ui.cloning.targetDir, ui.home)}…` : (() => {
      const name = repoNameFromUrl(ui.cloning.url);
      return name !== null ? `Cloning ${name}…` : "Cloning…";
    })();
    push(v_flex3().id("chooser-cloning").w_full().flex_none().pl(noteLeft(0)).pr(ROW_PAD_X).py(8).gap(4).child(div7().w_full().whitespace_normal().text_size(BODY).font_medium().text_color(t.foreground).child(headline)).child(div7().w_full().whitespace_normal().text_size(META).text_color(t.muted).child(ui.cloning.progress)));
    return { children, childIndex };
  }
  if (ui.homeError !== null) {
    push(quietRow(t, "chooser-home-error", ui.homeError, true));
    return { children, childIndex };
  }
  if (ui.hostId === "") {
    push(quietRow(t, "chooser-disconnected", "Connect to vibest to browse folders."));
    return { children, childIndex };
  }
  const { listed } = ui;
  const unsupported = ui.browseUnsupportedNote;
  const showNear = listed.showsNear && (unsupported === null || repoNameFromUrl(ui.fieldText) === null || listed.near.length > 0);
  if (showNear) {
    if (listed.kind === "url") {
      if (repoNameFromUrl(ui.fieldText) === null) {
        push(quietRow(t, "chooser-url-help", "Paste the address of a Git repository, with https or ssh."));
      } else {
        push(captionRow(t, "chooser-url-cap", "Clone into, or choose another folder below"));
        for (const row of listed.near)
          push(chooserRow(t, ui, row), row.key);
      }
    } else {
      push(captionRow(t, "chooser-near-cap", "Repositories next to your projects, last used first"));
      for (const row of listed.near)
        push(chooserRow(t, ui, row), row.key);
    }
    push(dividerRow(t, "chooser-near-divider"));
  }
  if (unsupported !== null) {
    push(quietRow(t, "chooser-browse-unsupported", unsupported));
    return { children, childIndex };
  }
  if (listed.kind === "find") {
    if (listed.matches.length === 0) {
      push(quietRow(t, "chooser-find-empty", `Nothing found for ${ui.fieldText.trim()}.`));
    } else {
      for (const row of listed.matches)
        push(chooserRow(t, ui, row), row.key);
    }
    push(dividerRow(t, "chooser-find-divider"));
    push(div7().id("chooser-find-explain").w_full().flex_none().pl(noteLeft(0)).pr(ROW_PAD_X).py(6).whitespace_normal().text_size(META).text_color(t.muted).child("Searched: repositories next to your projects, and folders shown in the tree. Enter a path to reach any other folder."));
    return { children, childIndex };
  }
  for (const line of listed.tree) {
    if (line.kind === "row")
      push(chooserRow(t, ui, line.row), line.row.key);
    else
      push(folderNoteRow(t, ui, line.key, line.depth, line.note), `note:${line.key}`);
  }
  return { children, childIndex };
};
var statusLine = (t, ui, action) => {
  if (ui.cloning !== null)
    return null;
  if (ui.cloneError !== null) {
    return v_flex3().flex_none().w_full().px(DIALOG_PAD).pt(8).pb(12).gap(2).when(action !== null && action.path !== "", (el) => el.child(div7().w_full().truncate().text_size(META).text_color(t.foreground).child(displayPath(action.path, ui.home)))).child(div7().w_full().whitespace_normal().text_size(META).text_color(destructiveColor(t)).child(ui.cloneError));
  }
  if (action === null) {
    if (ui.say === null)
      return null;
    return h_flex6().flex_none().w_full().px(DIALOG_PAD).pt(8).pb(12).items_center().child(div7().min_w(0).truncate().text_size(META).text_color(destructiveColor(t)).child(ui.say));
  }
  const note = ui.say ?? action.note;
  if (action.path === "" && note === null)
    return null;
  const tone = action.refused || ui.say !== null ? destructiveColor(t) : t.muted;
  return h_flex6().flex_none().w_full().px(DIALOG_PAD).pt(8).pb(12).gap(12).items_center().when(action.path !== "", (el) => el.child(div7().flex_initial().min_w(0).truncate().text_size(META).text_color(t.foreground).child(displayPath(action.path, ui.home)))).when(note !== null, (el) => el.child(div7().flex_1().min_w(0).truncate().text_size(META).text_color(tone).child(note)));
};
var keycapBadge = (t, keys, solid) => h_flex6().flex_none().h(18).px(5).rounded(RADIUS_SMALL).items_center().justify_center().bg(solid ? "#ffffff24" : t.hover).child(div7().text_size(META).text_color(solid ? t.solid_foreground : t.muted).child(keys));
var goButtonConfig = (ui, kind, action) => {
  if (ui.cloning !== null)
    return { label: "Cloning…", enabled: false, solid: true, cap: null };
  if (ui.adding)
    return { label: "Adding…", enabled: false, solid: true, cap: null };
  if (action !== null && action.target !== null) {
    const cap = action.enterActs ? "↵" : ui.isMac ? "⌘↵" : "Ctrl↵";
    return { label: `${action.verb} ${action.name}`, enabled: true, solid: action.primary, cap };
  }
  if (action !== null)
    return { label: action.verb, enabled: false, solid: action.primary, cap: null };
  return { label: kind === "url" ? "Clone" : "Add", enabled: false, solid: true, cap: null };
};
var footer = (t, ui, kind, action) => {
  const showCloneBtn = kind !== "url" && ui.cloning === null;
  const go = goButtonConfig(ui, kind, action);
  const goEl = button("folder-chooser-go", go.label).disabled(!go.enabled).h(BUTTON_HEIGHT).px(12).gap(INLINE_GAP_TIGHT).items_center().rounded(CARD_RADIUS).max_w(GO_MAX_W).when(go.solid, (el) => el.bg(t.solid).text_color(t.solid_foreground)).when(!go.solid, (el) => el.border(1).border_color(t.border).text_color(t.foreground)).when(!go.enabled, (el) => el.opacity(DISABLED_OPACITY)).when(go.enabled, (el) => el.cursor_pointer().hover((s) => go.solid ? s.opacity(0.9) : s.bg(t.hover)).on_click((_e, cx) => ui.onSubmit(cx))).child(oneLine(go.label).flex_initial().min_w(0).text_size(BODY).font_medium()).when(go.cap !== null, (el) => el.child(keycapBadge(t, go.cap, go.solid)));
  const cloneBtn = button("folder-chooser-clone-url", "Clone from a URL").ml(-CONTROL_INSET_X).h(BUTTON_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded(CARD_RADIUS).text_size(BODY).font_medium().text_color(t.muted).cursor_pointer().hover((s) => s.bg(t.hover).text_color(t.foreground)).on_click((_e, cx) => ui.onEnterUrl(cx)).child(svg4(icon("link")).size(CHROME_ICON).flex_none()).child("Clone from a URL");
  const cancelEl = dialogButton(t, "folder-chooser-cancel", "Cancel", "Cancel", false, false, (cx) => ui.onClose(cx));
  return dialogFooter(t, {
    leading: showCloneBtn ? [cloneBtn] : [],
    trailing: [cancelEl, goEl]
  });
};
var addProjectView = (t, ui, body) => {
  const { kind, action } = ui.listed;
  const status = statusLine(t, ui, action);
  return v_flex3().id("add-project-dialog").size_full().text_color(t.foreground).on_key_down((event, cx) => ui.onKeyDown(event, cx)).child(header(t, ui)).child(inputLine(t, ui)).child(v_flex3().id("folder-chooser-list").role("tree").accessibility_label("Folders").track_focus(ui.listHandle).tab_index(0).flex_1().min_h(0).w_full().px(8).pt(8).overflow_y_scrollbar().track_scroll(ui.scroll).children(body.children)).when(status !== null, (el) => el.child(status)).child(footer(t, ui, kind, action));
};
var SLOW_DIR_MS = 300;

// apps/vibest-herdr-app-layout/src/mods/vibest-add-project/index.ts
var TYPEAHEAD_MS = 800;
var DEFAULT_PLACEHOLDER = "Search, or enter a path or Git URL";
var URL_PLACEHOLDER = "Git URL";
var UNSUPPORTED_PLACEHOLDER = "Enter a path or Git URL";
var given = () => props() ?? {};
var classifyDirError = (error) => {
  if (error instanceof VibestdError) {
    if (error.tag === "DirectoryUnreadable" || error.status === 403)
      return { kind: "unreadable" };
    if (error.tag === "DirectoryNotFound" || error.status === 404)
      return { kind: "not_found" };
  }
  return { kind: "failed", message: error.message };
};

class AddProject extends View {
  isMac = false;
  chooser;
  feed;
  tiles;
  field;
  fieldPlaceholder = DEFAULT_PLACEHOLDER;
  inputFocused = true;
  listHandle;
  scroll;
  hostMenu;
  cx;
  closed = false;
  homeInFlight = new Set;
  suggestInFlight = new Set;
  dirInFlight = new Set;
  adding = false;
  cloning = null;
  cloneError = null;
  homeError = null;
  pendingScrollKey = null;
  typeahead = "";
  typeaheadAt = 0;
  init(_props, cx) {
    this.cx = cx;
    this.isMac = window3()?.platform === "macos";
    this.chooser = new ChooserState(this.isMac);
    this.feed = new SharedVibestState;
    this.tiles = new ProjectTiles(cx);
    this.listHandle = cx.focus_handle();
    this.scroll = ScrollHandle2.new();
    this.hostMenu = new HostMenu(cx);
    if (!checking3())
      this.hostMenu.bindKeys(cx);
    this.field = this.makeField(DEFAULT_PLACEHOLDER, "");
    if (!checking3()) {
      this.pickInitialHost();
      this.field.focus();
    }
  }
  close() {
    this.closed = true;
    this.field.release();
    this.listHandle.release();
    this.scroll.release();
    this.hostMenu.release();
  }
  makeField(placeholder, value) {
    const input = InputState.new({ placeholder, value });
    this.fieldPlaceholder = placeholder;
    input.on("focus", (_e, focused) => {
      this.inputFocused = true;
      focused.notify();
    });
    input.on("blur", (_e, blurred) => {
      this.inputFocused = false;
      blurred.notify();
    });
    input.on("change", (_e, changed) => this.onFieldChange(changed));
    input.on("submit", (event, submitted) => {
      if (event.secondary)
        this.submit(submitted);
      else
        this.handleEnter(submitted);
    });
    return input;
  }
  syncPlaceholder(keepFocus) {
    const text = this.field.value();
    const kind = this.chooser.kind(text);
    const wanted = kind === "url" ? URL_PLACEHOLDER : this.chooser.browseUnsupported() !== null ? UNSUPPORTED_PLACEHOLDER : DEFAULT_PLACEHOLDER;
    if (wanted === this.fieldPlaceholder)
      return;
    const wasFocused = keepFocus || this.inputFocused;
    this.field.release();
    this.field = this.makeField(wanted, text);
    if (wasFocused)
      this.field.focus();
  }
  dismiss() {
    const { overlay } = given();
    if (overlay)
      closeOverlay(overlay);
  }
  hosts() {
    return orderHosts(chooserHosts(this.feed.state, this.isMac));
  }
  hostProjects(hostId, activeGroup) {
    const { state } = this.feed;
    const onHost = state.projects.filter((p) => p.environmentId === hostId).sort((a, b) => b.changedAt - a.changedAt);
    const ordered = onHost.map((p) => normalizePath(p.project.directory));
    const chosenGroup = activeGroup === undefined ? panelProject(state).chosen?.group : activeGroup;
    const current = chosenGroup?.members.find((m) => m.environmentId === hostId);
    const currentDir = current ? normalizePath(current.project.project.directory) : null;
    if (currentDir !== null) {
      const at = ordered.indexOf(currentDir);
      if (at > 0) {
        ordered.splice(at, 1);
        ordered.unshift(currentDir);
      }
    }
    return {
      lastDir: currentDir ?? ordered[0] ?? null,
      parents: projectParents(ordered),
      dirs: new Set(ordered)
    };
  }
  groupsByDir(groups, hostId) {
    const byDir = new Map;
    for (const group of groups) {
      for (const member of group.members) {
        if (member.environmentId === hostId)
          byDir.set(normalizePath(member.project.project.directory), group);
      }
    }
    return byDir;
  }
  currentList(activeGroup) {
    const { hostId } = this.chooser;
    const hp = this.hostProjects(hostId, activeGroup);
    const listed = this.chooser.list(this.field.value(), hp.dirs, hp.parents);
    return { hostId, hp, listed };
  }
  opensAtKey(lastDir) {
    const userHome = this.chooser.home();
    if (userHome === null)
      return null;
    const target = lastDir ? parentDir(lastDir) : userHome;
    return treeKey(target, userHome);
  }
  pickInitialHost(activeEnv) {
    const { state } = this.feed;
    const all = this.hosts();
    const envId = activeEnv ?? panelProject(state).member?.environmentId;
    const preferred = envId && isHostConnected(state, envId) ? all.find((h) => h.environmentId === envId && h.offline === null) : undefined;
    const chosen = preferred ?? all.find((h) => h.isLocal && h.offline === null) ?? all.find((h) => h.offline === null);
    if (chosen)
      this.beginHost(chosen);
  }
  beginHost(host) {
    const hp = this.hostProjects(host.environmentId);
    this.cloneError = null;
    this.homeError = null;
    const text = this.field.value();
    const plan = this.chooser.beginHost(host, hp.lastDir);
    if (plan.suggestions)
      this.startSuggestions(host.environmentId);
    if (plan.home)
      this.startHome(host.environmentId);
    if (plan.dirs.length > 0)
      this.startDirs(host.environmentId, plan.dirs);
    if (this.chooser.kind(text) === "dir") {
      this.field.set_value("");
    } else {
      const fetch = this.chooser.onTextChanged(text, hp.dirs, hp.parents);
      if (fetch.length > 0)
        this.startDirs(host.environmentId, fetch);
    }
    this.syncPlaceholder(false);
  }
  takeBrowseUnsupported(hostId, error) {
    const older = unknownTo(error);
    if (older === null)
      return false;
    const isLocal = this.feed.state.localEnvironmentId === hostId;
    if (this.chooser.hostId === hostId)
      this.homeError = null;
    this.chooser.onBrowseUnsupported(hostId, older, isLocal ? home2() : null);
    if (this.chooser.hostId === hostId) {
      const hp = this.hostProjects(hostId);
      this.chooser.onTextChanged(this.field.value(), hp.dirs, hp.parents);
      this.syncPlaceholder(false);
    }
    return true;
  }
  startHome(hostId) {
    if (this.homeInFlight.has(hostId))
      return;
    this.homeInFlight.add(hostId);
    this.cx.spawn(async (task) => {
      try {
        const page = await listDirectory(hostId);
        if (this.closed)
          return;
        this.homeInFlight.delete(hostId);
        if (page === null)
          return;
        if (this.chooser.hostId === hostId)
          this.homeError = null;
        const hp = this.hostProjects(hostId);
        const text = this.field.value();
        const fetch = this.chooser.onHomeLoaded(hostId, page, hp.lastDir, hp.dirs, text);
        if (fetch.length > 0)
          this.startDirs(hostId, fetch);
        if (this.chooser.hostId === hostId && this.chooser.kind(text) === "dir" && this.chooser.mark !== null) {
          this.pendingScrollKey = this.chooser.mark;
        }
        this.syncPlaceholder(false);
      } catch (err) {
        if (this.closed)
          return;
        this.homeInFlight.delete(hostId);
        const error = err instanceof Error ? err : new Error(String(err));
        if (!this.takeBrowseUnsupported(hostId, error) && this.chooser.hostId === hostId) {
          this.homeError = error.message;
        }
      }
      task.notify();
    });
  }
  startSuggestions(hostId) {
    if (this.suggestInFlight.has(hostId))
      return;
    this.suggestInFlight.add(hostId);
    this.cx.spawn(async (task) => {
      try {
        const items = await listProjectSuggestions(hostId);
        if (this.closed)
          return;
        this.suggestInFlight.delete(hostId);
        this.chooser.onSuggestions(hostId, { kind: "loaded", dirs: items.map((s) => s.directory) });
      } catch {
        if (this.closed)
          return;
        this.suggestInFlight.delete(hostId);
        this.chooser.onSuggestions(hostId, { kind: "unsupported" });
      }
      task.notify();
    });
  }
  startDirs(hostId, dirs) {
    for (const rawDir of dirs) {
      const dir = normalizePath(rawDir);
      const jobKey = `${hostId}:${dir}`;
      if (this.dirInFlight.has(jobKey))
        continue;
      this.dirInFlight.add(jobKey);
      this.cx.timer.after(SLOW_DIR_MS, (later) => {
        if (this.closed || !this.dirInFlight.has(jobKey))
          return;
        if (this.chooser.markLoadingSlow(hostId, dir))
          later.notify();
      });
      this.cx.spawn(async (task) => {
        try {
          const page = await listDirectory(hostId, dir);
          if (this.closed)
            return;
          this.dirInFlight.delete(jobKey);
          const state = page ? { kind: "loaded", entries: page.data } : { kind: "not_found" };
          this.finishDir(hostId, dir, state);
        } catch (err) {
          if (this.closed)
            return;
          this.dirInFlight.delete(jobKey);
          const error = err instanceof Error ? err : new Error(String(err));
          if (!this.takeBrowseUnsupported(hostId, error)) {
            this.finishDir(hostId, dir, classifyDirError(error));
          }
        }
        task.notify();
      });
    }
  }
  finishDir(hostId, dir, state) {
    const hp = this.hostProjects(hostId);
    const text = this.field.value();
    const beforeMark = this.chooser.mark;
    const fetch = this.chooser.onDirLoaded(hostId, dir, state, hp.dirs, text);
    if (fetch.length > 0)
      this.startDirs(hostId, fetch);
    if (this.chooser.hostId !== hostId)
      return;
    if (this.chooser.mark !== beforeMark && this.chooser.mark !== null) {
      this.pendingScrollKey = this.chooser.mark;
      return;
    }
    const hasNote = state.kind === "unreadable" || state.kind === "not_found" || state.kind === "failed" || state.kind === "loaded" && state.entries.length === 0;
    if (hasNote && this.chooser.mark !== null && normalizePath(rowPath(this.chooser.mark)) === normalizePath(dir)) {
      this.pendingScrollKey = `note:n:${this.chooser.mark}`;
    }
  }
  selectHost(host, cx) {
    this.hostMenu.reset();
    if (host.offline !== null || this.cloning !== null) {
      cx.notify();
      return;
    }
    if (this.chooser.hostId !== host.environmentId)
      this.beginHost(host);
    cx.notify();
  }
  onFieldChange(cx) {
    const { hostId } = this.chooser;
    if (hostId === "")
      return;
    const text = this.field.value();
    const hp = this.hostProjects(hostId);
    this.cloneError = null;
    const fetch = this.chooser.onTextChanged(text, hp.dirs, hp.parents);
    if (fetch.length > 0)
      this.startDirs(hostId, fetch);
    if (this.chooser.kind(text) === "dir" && this.chooser.mark !== null) {
      this.pendingScrollKey = this.chooser.mark;
    }
    this.syncPlaceholder(true);
    cx.notify();
  }
  enterUrlMode(cx) {
    this.chooser.forceUrl = true;
    this.field.set_value("");
    this.cloneError = null;
    this.syncPlaceholder(true);
    this.onFieldChange(cx);
    this.field.focus();
  }
  leaveUrlMode(cx) {
    this.chooser.forceUrl = false;
    this.field.set_value("");
    this.cloneError = null;
    this.syncPlaceholder(true);
    this.onFieldChange(cx);
    this.field.focus();
  }
  markKey(key, cx) {
    this.chooser.mark = key;
    this.chooser.say = null;
    this.cloneError = null;
    this.pendingScrollKey = key;
    cx.notify();
  }
  revealMatch(path, cx) {
    const { hostId } = this.chooser;
    if (hostId === "")
      return;
    this.field.set_value("");
    this.cloneError = null;
    const { key, fetch } = this.chooser.revealFolder(path);
    if (fetch.length > 0)
      this.startDirs(hostId, fetch);
    this.pendingScrollKey = key;
    this.listHandle.focus();
    cx.notify();
  }
  pressRow(row, doubleClick, cx) {
    if (this.cloning !== null || this.adding)
      return;
    const { hostId, hp, listed } = this.currentList();
    if (doubleClick) {
      if (isLeafAction(row)) {
        this.chooser.mark = row.key;
        this.chooser.say = null;
        this.cloneError = null;
        const action = this.chooser.actionForRow(this.field.value(), listed.kind, row);
        if (action !== null)
          this.submitAction(hostId, action, cx);
        return;
      }
      if (listed.kind === "find")
        this.revealMatch(row.path, cx);
      return;
    }
    if (listed.kind === "dir")
      this.field.set_value("");
    this.chooser.say = null;
    this.cloneError = null;
    this.chooser.mark = row.key;
    if (!isLeafAction(row) && listed.kind !== "find") {
      const fetch = this.chooser.toggleTreeRow(row.key, hp.dirs);
      if (fetch.length > 0)
        this.startDirs(hostId, fetch);
    }
    this.listHandle.focus();
    cx.notify();
  }
  handleEnter(cx) {
    const { hostId, hp, listed } = this.currentList();
    const outcome = enterOutcome(listed, this.chooser.mark);
    if (outcome.kind === "submit")
      return this.submitAction(hostId, outcome.action, cx);
    if (outcome.kind === "reveal")
      return this.revealMatch(outcome.path, cx);
    if (outcome.kind === "open") {
      const fetch = this.chooser.openTreeRow(outcome.key, hp.dirs);
      if (fetch.length > 0)
        this.startDirs(hostId, fetch);
      this.listHandle.focus();
      cx.notify();
    }
  }
  handleTabComplete(cx) {
    const { hostId, hp } = this.currentList();
    const text = this.field.value();
    if (this.chooser.kind(text) !== "dir")
      return false;
    const completed = this.chooser.tabComplete(text, hp.dirs, hp.parents);
    if (completed === null)
      return false;
    this.field.set_value(completed.next);
    if (completed.fetch.length > 0)
      this.startDirs(hostId, completed.fetch);
    if (this.chooser.mark !== null)
      this.pendingScrollKey = this.chooser.mark;
    this.field.focus();
    cx.notify();
    return true;
  }
  onKeyDown(event, cx) {
    if (this.hostMenu.open) {
      if (event.key === "escape") {
        cx.stop_propagation();
        this.hostMenu.close(cx);
        this.hostMenu.buttonHandle.focus();
      }
      return;
    }
    if (event.key === "escape") {
      cx.stop_propagation();
      this.dismiss();
      return;
    }
    if (this.hostMenu.buttonHandle.is_focused())
      return;
    if (this.cloning !== null || this.adding)
      return;
    const inField = this.inputFocused;
    const { modifiers } = event;
    const cmdOrCtrl = modifiers.platform || modifiers.control;
    if (event.key === "enter") {
      cx.stop_propagation();
      if (cmdOrCtrl)
        this.submit(cx);
      else
        this.handleEnter(cx);
      return;
    }
    if (inField && event.key === "tab" && !modifiers.shift && !cmdOrCtrl && !modifiers.alt) {
      if (this.handleTabComplete(cx))
        cx.stop_propagation();
      return;
    }
    if (inField && event.key === "backspace" && this.field.value() === "" && this.chooser.forceUrl) {
      cx.stop_propagation();
      this.leaveUrlMode(cx);
      return;
    }
    if (event.key === "down") {
      cx.stop_propagation();
      const { hp, listed } = this.currentList();
      const next = stepDownKey(listed, this.chooser.mark, this.opensAtKey(hp.lastDir));
      if (next !== null)
        this.markKey(next, cx);
      this.listHandle.focus();
      return;
    }
    if (inField)
      return;
    const { hostId, hp, listed } = this.currentList();
    if (event.key === "up") {
      cx.stop_propagation();
      const prev = stepUpKey(listed, this.chooser.mark);
      if (prev === "field") {
        this.chooser.mark = null;
        this.field.focus();
        cx.notify();
      } else {
        this.markKey(prev, cx);
      }
      return;
    }
    if (event.key === "home" || event.key === "end") {
      cx.stop_propagation();
      const target = edgeKey(listed, event.key === "home");
      if (target !== null)
        this.markKey(target, cx);
      return;
    }
    if (event.key === "pageup" || event.key === "pagedown") {
      cx.stop_propagation();
      const target = pageKey(listed, this.chooser.mark, event.key === "pagedown");
      if (target !== null)
        this.markKey(target, cx);
      return;
    }
    if (event.key === "right") {
      const out = rightOutcome(listed, this.chooser.mark);
      if (out.kind === "none")
        return;
      cx.stop_propagation();
      if (out.kind === "mark") {
        this.markKey(out.key, cx);
      } else {
        const fetch = this.chooser.openTreeRow(out.key, hp.dirs);
        if (fetch.length > 0)
          this.startDirs(hostId, fetch);
        cx.notify();
      }
      return;
    }
    if (event.key === "left") {
      const out = leftOutcome(listed, this.chooser.mark);
      if (out.kind === "none")
        return;
      cx.stop_propagation();
      if (out.kind === "close") {
        this.chooser.closeTreeRow(out.key);
        cx.notify();
      } else {
        this.markKey(out.key, cx);
      }
      return;
    }
    const ch = event.key_char;
    if (ch && [...ch].length === 1 && !cmdOrCtrl && !modifiers.alt && ch.trim() !== "") {
      cx.stop_propagation();
      const now = Date.now();
      this.typeahead = now - this.typeaheadAt < TYPEAHEAD_MS ? this.typeahead + ch : ch;
      this.typeaheadAt = now;
      const hit = typeaheadKey(listed, this.chooser.mark, this.typeahead.toLowerCase());
      if (hit !== null)
        this.markKey(hit, cx);
    }
  }
  submit(cx) {
    const { hostId, listed } = this.currentList();
    if (listed.action !== null)
      this.submitAction(hostId, listed.action, cx);
  }
  finishAdded(hostId, projectId) {
    setShared8(SIGNAL.addedProject, JSON.stringify({ environmentId: hostId, projectId }));
    this.dismiss();
  }
  submitAction(hostId, action, cx) {
    if (action.target === null || this.adding || this.cloning !== null)
      return;
    const url = this.field.value().trim();
    if (action.verb === "Open" && action.target.kind === "dir") {
      const group = this.groupsByDir(projectGroups2(this.feed.state), hostId).get(normalizePath(action.target.path)) ?? null;
      if (group !== null) {
        this.dismiss();
        openProjectOn(group, hostId, cx);
        return;
      }
      this.startProjectAdd(hostId, action.target.path, cx);
      return;
    }
    if (action.verb === "Add" && action.target.kind === "dir") {
      this.startProjectAdd(hostId, action.target.path, cx);
      return;
    }
    if (action.verb === "Clone") {
      const targetDir = action.target.kind === "dir" ? action.target.path : null;
      this.startProjectClone(hostId, url, targetDir, cx);
    }
  }
  startProjectAdd(hostId, directory, cx) {
    this.adding = true;
    this.chooser.say = null;
    cx.notify();
    this.cx.spawn(async (task) => {
      try {
        const projectId = await addProject(directory, hostId);
        if (this.closed)
          return;
        this.adding = false;
        if (projectId !== null) {
          this.finishAdded(hostId, projectId);
        } else {
          this.chooser.say = "Couldn't add the project";
          task.notify();
        }
      } catch (err) {
        if (this.closed)
          return;
        this.adding = false;
        this.chooser.say = err instanceof Error ? err.message : String(err);
        task.notify();
      }
    });
  }
  startProjectClone(hostId, url, targetDir, cx) {
    this.hostMenu.reset();
    this.cloneError = null;
    this.cloning = { hostId, url, targetDir, progress: "Starting git clone…" };
    cx.notify();
    this.cx.spawn(async (task) => {
      try {
        const payload = targetDir !== null ? { url, directory: targetDir } : { url };
        const cloned = await cloneProject(hostId, payload, (line) => {
          if (this.closed || this.cloning === null)
            return;
          this.cloning = { ...this.cloning, progress: line };
          task.notify();
        }, () => this.closed);
        if (this.closed)
          return;
        this.cloning = null;
        this.finishAdded(hostId, cloned.projectId);
      } catch (err) {
        if (this.closed)
          return;
        const message = err instanceof Error ? err.message : String(err);
        this.cloning = null;
        this.cloneError = cloneErrorLine(message, url);
        task.notify();
      }
    });
  }
  render(_cx) {
    const t = themeColors();
    const { state } = this.feed;
    const { chosen, member, groups } = panelProject(state);
    if (!checking3() && this.chooser.hostId === "")
      this.pickInitialHost(member?.environmentId);
    if (!checking3())
      this.tiles.find(groups);
    const { hostId, listed } = this.currentList(chosen?.group);
    const hosts = this.hosts();
    const byDir = this.groupsByDir(groups, hostId);
    this.hostMenu.sync(hosts);
    const ui = {
      isMac: this.isMac,
      hosts,
      hostId,
      hostMenuOpen: this.hostMenu.open,
      hostMenuMark: this.hostMenu.mark,
      hostButtonHandle: this.hostMenu.buttonHandle,
      hostMenuHandle: this.hostMenu.menuHandle,
      hostMenuScroll: this.hostMenu.scroll,
      isLocalMac: this.chooser.isLocalMac(),
      home: this.chooser.home(),
      forceUrl: this.chooser.forceUrl,
      field: this.field,
      fieldText: this.field.value(),
      fieldPlaceholder: this.fieldPlaceholder,
      listed,
      mark: this.chooser.mark,
      say: this.chooser.say,
      browseUnsupportedNote: this.chooser.browseUnsupportedNote(),
      homeError: this.homeError,
      cloning: this.cloning,
      cloneError: this.cloneError,
      adding: this.adding,
      listHandle: this.listHandle,
      scroll: this.scroll,
      tiles: this.tiles,
      projectGroupAt: (path) => byDir.get(normalizePath(path)) ?? null,
      onHostMenuOpenChange: (open, cx) => {
        if (open)
          this.hostMenu.openWith(hosts, hostId, this.cloning !== null, cx);
        else
          this.hostMenu.close(cx);
      },
      onHostMenuClose: (cx) => this.hostMenu.close(cx),
      onHostButtonKeyDown: (event, cx) => this.hostMenu.onButtonKeyDown(event, hosts, hostId, this.cloning !== null, cx),
      onHostMenuKeyDown: (event, cx) => this.hostMenu.onMenuKeyDown(event, hosts, (host, nextCx) => this.selectHost(host, nextCx), cx),
      onHoverHost: (hovered, cx) => this.hostMenu.hover(hovered, cx),
      onSelectHost: (host, cx) => this.selectHost(host, cx),
      onLeaveUrl: (cx) => this.leaveUrlMode(cx),
      onEnterUrl: (cx) => this.enterUrlMode(cx),
      onPressRow: (row, doubleClick, cx) => this.pressRow(row, doubleClick, cx),
      onClose: () => this.dismiss(),
      onSubmit: (cx) => this.submit(cx),
      onKeyDown: (event, cx) => this.onKeyDown(event, cx)
    };
    const body = buildBody(t, ui);
    if (this.pendingScrollKey !== null) {
      const idx = body.childIndex.get(this.pendingScrollKey);
      if (idx !== undefined)
        this.scroll.scroll_to_item(idx);
      this.pendingScrollKey = null;
    }
    return addProjectView(t, ui, body);
  }
}
export {
  AddProject as default
};
