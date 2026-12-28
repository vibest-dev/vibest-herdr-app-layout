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

// packages/schema/src/project-folder.ts
var ProjectFolder = {
  projects: "projects",
  notes: "notes.md",
  preferences: "preferences.md",
  memory: "memory",
  memoryIndex: "MEMORY.md",
  artifacts: "artifacts",
  sessions: "sessions",
  codemode: "codemode"
};
var projectNotesPath = (directory) => `${directory.endsWith("/") ? directory.slice(0, -1) : directory}/${ProjectFolder.notes}`;

// packages/schema/src/text.ts
var MARK = "…";
var LAST_ASCII = 127;
var CLUSTER = /\r\n|\p{RI}{2}|.(?:[\p{M}\p{Emoji_Modifier}\u{1160}-\u{11ff}\u{200c}\u{e0020}-\u{e007f}]|\u{200d}\p{Extended_Pictographic}?)*/gsu;
var clusterStartWithoutIntl = (text, index) => {
  let from = index;
  while (from > 0 && (text.charCodeAt(from) > LAST_ASCII || text[from] === `
`))
    from--;
  for (const match of text.slice(from, index + 2).matchAll(CLUSTER)) {
    const start = from + match.index;
    if (start + match[0].length > index)
      return start;
  }
  return index;
};
var clusterStart = (text, index) => {
  const Segmenter = globalThis.Intl?.Segmenter;
  if (Segmenter === undefined)
    return clusterStartWithoutIntl(text, index);
  const segments = new Segmenter(undefined, { granularity: "grapheme" }).segment(text.slice(0, index + 2));
  return segments.containing(index)?.index ?? index;
};
var cut = (text, max, mark = MARK) => text.length <= max ? text : `${text.slice(0, clusterStart(text, Math.max(0, max - mark.length)))}${mark}`;
var firstLine = (text, mark = MARK) => {
  const end = text.indexOf(`
`);
  return end === -1 ? text : `${text.slice(0, end).trimEnd()}${mark}`;
};
var cap = (items, max) => ({
  shown: items.slice(0, max),
  more: Math.max(0, items.length - max)
});

// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var sameSession = (a, b) => a.environmentId === b.environmentId && a.sessionId === b.sessionId;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "This layout doesn't match your Vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
var cannotWatch = (note) => CANNOT_WATCH.has(note);
var starterOf = ({ session, parent, parentEnvironmentId }) => parent === null ? null : { environmentId: parentEnvironmentId ?? session.environmentId, sessionId: parent };
var failureOf = ({ execution }) => execution?.outcome === "failed" || execution?.outcome === "not_started" ? execution.summary : null;
var shownStatus = ({ session, status, away }) => {
  if (away)
    return "unknown";
  const live = status === "unknown" && session.state === "running" ? "working" : status;
  if (session.needs === undefined || live === "working" || live === "blocked" || live === "error")
    return live;
  if (session.needs !== null && failureOf(session) !== null)
    return "error";
  if (session.needs === "look")
    return "done";
  return live === "done" ? "idle" : live;
};
var runningInHc = (s) => s.session.terminal?.runtime === "hc";
var sharesName = (environments, { environmentId, name }) => environments.some((each) => each.environmentId !== environmentId && each.name === name);
var loginCommand = (environments, environment) => `vibest environment login ${sharesName(environments, environment) ? environment.environmentId : environment.name}`;
var inHc = (environment) => environment.here?.find((item) => item.runtime === "hc");
var hcMachine = (environment) => inHc(environment)?.as;
var environmentDown = (state, environmentId) => {
  if (cannotWatch(state.note))
    return state.note;
  const environment = state.environments.find((each) => each.environmentId === environmentId);
  return environment && environment.status !== "connected" ? environment.why ?? `${environment.name} is ${environment.status.replaceAll("_", " ")}` : null;
};
var isDisconnected = (state, environmentId) => environmentDown(state, environmentId) !== null;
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
var RANK = { blocked: 5, error: 4, done: 3, working: 2, idle: 1, unknown: 0 };
var loudest = (statuses) => statuses.reduce((best, status) => status !== "unknown" && RANK[status] > RANK[best] ? status : best, "idle");
var STATUS_LABEL = {
  idle: null,
  working: "Working",
  blocked: "Needs you",
  done: "Done",
  error: "Error",
  unknown: null
};
var statusLabel = (status) => STATUS_LABEL[status] ?? "Idle";
var STATUS_TONE = {
  idle: "idle",
  working: "working",
  blocked: "blocked",
  done: "done",
  error: "blocked",
  unknown: "unknown"
};
var BUSY = {
  idle: false,
  working: true,
  blocked: true,
  done: false,
  error: false,
  unknown: false
};
var isBusy = (status) => BUSY[status];
var relativeTime = (at, now) => {
  if (at === null)
    return "";
  const minutes = Math.floor(Math.max(0, now - at) / 60000);
  if (minutes < 1)
    return "now";
  if (minutes < 60)
    return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? `${hours}h` : `${Math.floor(hours / 24)}d`;
};

// packages/state/src/project-status.ts
var projectStatus = (sessions, openAttention) => openAttention > 0 ? "blocked" : loudest(sessions.map(shownStatus));
var INBOX = {
  blocked: "needs-you",
  error: "needs-you",
  done: "done",
  working: "working",
  idle: "idle",
  unknown: "idle"
};
var agentInbox = (session) => INBOX[shownStatus(session)];

// packages/state/src/project-focus.ts
var mergeIssues = (own, updates) => {
  const newer = updates.filter((update) => own.every((each) => each.issueId !== update.issueId || each.updatedAt < update.updatedAt));
  return newer.length === 0 ? own : [...own.filter((each) => !newer.some((update) => update.issueId === each.issueId)), ...newer];
};
var URGENCY = {
  idle: 0,
  working: 1,
  blocked: 2,
  done: 0,
  error: 2,
  unknown: 0
};
var urgency = (card) => URGENCY[shownStatus(card.session)];
var byUrgencyThenRecent = (a, b) => urgency(b) - urgency(a) || (b.session.session.activeAt ?? 0) - (a.session.session.activeAt ?? 0);
var projectRows = (group) => (group?.sessions ?? []).map((session) => ({ session, depth: 0 }));
var agentCards = (rows, issues) => {
  const names = new Map(rows.map((row) => [sessionKey(row.session.session), row.session.session.title]));
  const issuesOf = new Map;
  for (const issue of issues) {
    for (const key of new Set(issue.sessions.map(sessionKey))) {
      const linked = issuesOf.get(key);
      if (linked)
        linked.push(issue);
      else
        issuesOf.set(key, [issue]);
    }
  }
  const cards = rows.map(({ session }) => {
    const starter = starterOf(session);
    return {
      session,
      startedBy: starter ? names.get(sessionKey(starter)) ?? null : null,
      role: session.session.agent === "" || session.session.agent.toLowerCase() === session.session.title.toLowerCase() ? null : session.session.agent,
      issues: cardIssues(issuesOf.get(sessionKey(session.session)) ?? [])
    };
  });
  const active = cards.filter((card) => isBusy(shownStatus(card.session)));
  const finished = cards.filter((card) => !isBusy(shownStatus(card.session)));
  return { active: active.sort(byUrgencyThenRecent), finished: finished.sort(byUrgencyThenRecent) };
};
var issueRef = (card) => card.issues.map((issue) => `I-${issue.number}`).join(" ");
var waitsForYou = (status) => status === "blocked" || status === "error";
var headlineOf = (status, needsYou, toReview, working) => {
  if (waitsForYou(status))
    return `${needsYou} waiting for you`;
  if (toReview > 0)
    return `Nothing is waiting for you. ${toReview} to review`;
  return working > 0 ? `Nothing needs you. ${working} working` : "Nothing needs you";
};
var agentItem = (card, title) => ({
  id: sessionKey(card.session.session),
  kind: "session",
  title,
  detail: issueRef(card),
  session: card.session
});
var failureLine = (agent) => {
  const summary = failureOf(agent.session);
  return shownStatus(agent) === "error" && summary ? firstLine(summary.trim()) : null;
};
var stuckItem = (card) => {
  const { title } = card.session.session;
  const reason = failureLine(card.session);
  if (reason === null)
    return agentItem(card, `${title} is waiting for you`);
  const item = agentItem(card, `${title} stopped with an error`);
  return { ...item, detail: [reason, item.detail].filter((part) => part !== "").join(" · ") };
};
var focusOfStatus = {
  idle: null,
  working: "working",
  blocked: "stuck",
  done: null,
  error: "stuck",
  unknown: null
};
var workingAmong = (focus, rows) => {
  const listed = new Set(rows.map((row) => sessionKey(row.session.session)));
  return focus.working.filter((item) => listed.has(item.id)).length;
};
var focusOf = (cards, issues, attention) => {
  const all = [...cards.active, ...cards.finished];
  const open = attention.filter((ask) => ask.resolvedAt === null);
  const status = projectStatus(all.map((card) => card.session), open.length);
  const asks = (card, ask) => ask.sessionId !== null && sameSession({ environmentId: ask.environmentId, sessionId: ask.sessionId }, card.session.session);
  const quiet = (card, kind) => focusOfStatus[shownStatus(card.session)] === kind && !open.some((ask) => asks(card, ask));
  const asked = open.map((ask) => {
    const session = all.find((card) => asks(card, ask))?.session ?? null;
    return { kind: "attention", id: ask.attentionId, title: ask.summary, detail: session?.session.title ?? "", session };
  });
  const stuck = all.flatMap((card) => quiet(card, "stuck") ? [stuckItem(card)] : []);
  const inReview = issues.flatMap((issue) => issue.status === "in_review" ? [
    {
      id: issue.issueId,
      title: `I-${issue.number} ${issue.title}`,
      detail: "In review",
      kind: "issue",
      session: all.find((card) => card.issues.includes(issue))?.session ?? null
    }
  ] : []);
  const working = all.flatMap((card) => quiet(card, "working") ? [agentItem(card, card.session.session.title)] : []);
  const needsYou = [...asked, ...stuck];
  const toReview = inReview;
  return {
    status,
    needsYou,
    toReview,
    working,
    headline: headlineOf(status, needsYou.length, toReview.length, working.length)
  };
};
var ISSUE_ORDER = [
  "in_review",
  "blocked",
  "in_progress",
  "todo",
  "backlog",
  "done",
  "canceled"
];
var ISSUE_LABELS = {
  backlog: "Backlog",
  todo: "Todo",
  in_progress: "In progress",
  in_review: "In review",
  blocked: "Blocked",
  done: "Done",
  canceled: "Canceled"
};
var issueLabel = (status) => ISSUE_LABELS[status];
var isClosedIssue = (status) => status === "done" || status === "canceled";
var cardIssues = (issues) => [...issues].sort((a, b) => Number(isClosedIssue(a.status)) - Number(isClosedIssue(b.status)) || b.number - a.number);
var openIssueCount = (issues) => issues.filter((issue) => !isClosedIssue(issue.status)).length;
var firstBranch = (branch) => {
  const [first = "", ...rest] = branch.split(",").map((b) => b.trim());
  return rest.length > 0 ? `${first} +${rest.length}` : first;
};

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
var pendingEnvironments = (state, lists) => {
  if (state.note !== "" || state.localEnvironmentId === null)
    return null;
  const pending = new Set([state.localEnvironmentId, ...state.environments.map((e) => e.environmentId)]);
  for (const list of lists)
    pending.delete(list.environmentId);
  return pending;
};
var placed = (state, live) => ({
  ...state,
  sessions: state.sessions.map((s) => runningInHc(s) ? { ...s, address: live.get(s.session.sessionId) ?? null } : s)
});
var viewOf = (raw, note) => raw === "" ? emptyState(note) : JSON.parse(raw);
var harnessListsOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var issuesOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var repliesOf = (raw) => raw === "" ? [] : JSON.parse(raw);

// packages/state/src/panel-data.ts
var loadedBundle = (bundle, snap, now) => ({
  ...bundle,
  loading: false,
  issues: snap.issues,
  info: snap.info,
  notes: snap.notes === undefined ? bundle.notes : snap.notes,
  loadFailed: false,
  loadedAt: now
});
var withIssueUpdates = (bundle, updates) => {
  const issues = mergeIssues(bundle.issues, updates);
  return issues === bundle.issues ? bundle : { ...bundle, issues };
};
var withFeedIssues = (bundle, projectId, updates) => bundle === null || projectId === undefined ? bundle : withIssueUpdates(bundle, updates.filter((issue) => issue.projectId === projectId && issue.environmentId === bundle.environmentId));
var steadyAgents = (rows, issues) => {
  const { active, finished } = agentCards(rows, issues);
  return [...active, ...finished].sort(({ session: { session: a } }, { session: { session: b } }) => b.createdAt - a.createdAt || a.sessionId.localeCompare(b.sessionId));
};
var BRANCH_MIN = 80;
var agentLine = (room, gap, issues, more, branch) => {
  let shown = issues.length;
  let taken = issues.reduce((sum, width) => sum + width + gap, 0);
  while (shown > 0 && taken - gap > room) {
    if (shown === issues.length)
      taken += more + gap;
    taken -= issues[--shown] + gap;
  }
  return { issues: shown, branch: branch > 0 && taken + Math.min(branch, BRANCH_MIN) <= room };
};
var agentRows = (top, cards, pinned, folded) => {
  if (!top)
    return [];
  const children = new Map;
  for (const card of cards) {
    const starter = starterOf(card.session);
    if (!starter)
      continue;
    const above = sessionKey(starter);
    const siblings = children.get(above);
    if (siblings)
      siblings.push(card);
    else
      children.set(above, [card]);
  }
  const waits = (row) => agentInbox(row.session) === "needs-you";
  const priority = (row) => 2 * Number(waits(row) || row.waiting > 0) + Number(row.pinned);
  const level = (parent, depth) => {
    const branches = (children.get(parent) ?? []).map((card) => {
      const key = sessionKey(card.session.session);
      const below = level(key, depth + 1);
      const direct = below.filter((row) => row.depth === depth + 1);
      const row = {
        ...card,
        depth,
        under: direct.reduce((n, child) => n + 1 + child.under, 0),
        waiting: direct.reduce((n, child) => n + Number(waits(child)) + child.waiting, 0),
        pinned: card.session.address !== null && pinned.has(card.session.address),
        folded: direct.length > 0 && folded.has(key)
      };
      return { row, below };
    });
    return branches.sort((a, b) => priority(b.row) - priority(a.row)).flatMap(({ row, below }) => row.folded ? [row] : [row, ...below]);
  };
  return level(sessionKey(top.session), 0);
};
var artifactFile = (folder, rel, machine, label) => ({
  project: { directory: folder.directory, label },
  path: `${folder.artifacts}/${rel}`,
  on: machine
});
var failedBundle = (bundle) => ({
  ...bundle,
  loading: false,
  loadFailed: true
});
var mayRead = (state, lists, member) => {
  const { environmentId } = member;
  const pending = pendingEnvironments(state, lists);
  const unreachable = state.environments.some((e) => e.environmentId === environmentId && e.status !== "connected" && e.status !== "connecting");
  return pending !== null && (unreachable || !pending.has(environmentId)) && state.projects.some((p) => p.project.projectId === member.project.project.projectId && p.environmentId === environmentId);
};
var NO_PROJECT = "No vibest project selected.";
var LOADING = "Loading…";
var ISSUES_NOT_LOADED = "Couldn't load issues";
var overviewUnknown = (member, bundle) => {
  if (member === null)
    return NO_PROJECT;
  return bundle === null || bundle.loadedAt === 0 && !bundle.loadFailed ? LOADING : "";
};
var issueTone = (status) => `issue_${status}`;
var isHttpUrl = (ref) => /^https?:\/\//i.test(ref.trim());
var artifactRelPath = (ref) => {
  const trimmed = ref.trim();
  if (trimmed === "" || isHttpUrl(trimmed))
    return null;
  const normalized = trimmed.replace(/^\.\//, "");
  const artifacts = `${ProjectFolder.artifacts}/`;
  if (!normalized.startsWith(artifacts))
    return null;
  const rel = normalized.slice(artifacts.length);
  return rel === "" ? null : rel;
};
var focusCardTarget = (item) => item.session?.address ? item.session : item.kind === "issue" ? "issues" : null;
var environmentNote = (environments, m) => m.status === "needs_login" ? `${m.name} needs a login: run ${loginCommand(environments, m)}` : [m.name, m.status.replaceAll("_", " "), m.why ?? ""].filter((part) => part !== "").join(" · ");
var projectOfflineEnvironments = (group, environments) => {
  if (!group)
    return [];
  return environments.filter((m) => m.status !== "connected" && group.members.some((member) => member.environmentId === m.environmentId));
};

// packages/state/src/panel-file.ts
var sameFile = (a, b) => a !== null && b !== null && a.path === b.path && a.on === b.on;
var fileName = (path) => path.split("/").pop() || path;

// packages/state/src/panel-tabs.ts
var PINNED_TAB = "overview";
var isPinnedTab = (tab) => tab === PINNED_TAB || tab === "attention";
var ALL_TABS = [
  "overview",
  "attention",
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
var closeTab = (open, tab) => {
  const at = open.indexOf(tab);
  if (at < 0 || open.length < 2 || tab === PINNED_TAB)
    return { open, next: null };
  const rest = open.filter((other) => other !== tab);
  return { open: rest, next: rest[Math.min(at, rest.length - 1)] ?? null };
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
var projectPanel = (panels, key) => {
  const saved = panels[key];
  return saved ? { ...initial, ...saved, open: openTabs(saved.open) } : initial;
};
var patchPanel = (panels, key, patch) => ({
  ...panels,
  [key]: { ...projectPanel(panels, key), ...patch }
});
var visibleDoc = (state) => isPanelTab(state.active) ? null : state.active;
var isInspectorTab = (item) => isPanelTab(item) && item !== "attention" && item !== "files" && item !== "changes" && item !== "prs";
var openItem = (state, item, keep = false) => {
  if (isPanelTab(item))
    return {
      ...state,
      active: item,
      open: isPinnedTab(item) || state.open.includes(item) ? state.open : [...state.open, item]
    };
  const { files, preview } = state;
  const existing = files.find((file) => sameFile(file, item));
  if (existing)
    return {
      ...state,
      active: item,
      files: item.project ? files.map((file) => file === existing ? item : file) : files,
      preview: keep && sameFile(item, preview) ? null : preview
    };
  return {
    ...state,
    active: item,
    files: preview && !keep ? files.map((file) => sameFile(file, preview) ? item : file) : [...files, item],
    preview: keep ? preview : item
  };
};
var closeItem = (state, item) => {
  if (isPanelTab(item)) {
    const { open, next } = closeTab(state.open, item);
    return { ...state, open, active: item === state.active && next !== null ? next : state.active };
  }
  const at = state.files.findIndex((file) => sameFile(file, item));
  const files = state.files.filter((file) => !sameFile(file, item));
  const rest = { ...state, files, preview: sameFile(item, state.preview) ? null : state.preview };
  if (!sameFile(item, visibleDoc(state)))
    return rest;
  const next = files[Math.min(at, files.length - 1)];
  return openItem(rest, next ?? (item.pull ? "prs" : item.project ? "library" : "files"));
};

// packages/state/src/start.ts
var issueTask = (number, title) => ({
  name: `I-${number} ${title}`,
  words: `Work on I-${number}: ${title}
`
});

// packages/state/src/project-card.ts
var folderEnd = (folder) => {
  const parts = folder.split("/").filter((part) => part !== "");
  return parts.length <= 2 ? folder : `…/${parts.slice(-2).join("/")}`;
};

// packages/state/src/project-groups.ts
var fullName = ({ label, machine }) => machine === null ? label : `${label} · ${machine}`;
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
var steady = (a, b) => sessionOrder(a, b) || a.session.title.localeCompare(b.session.title) || a.session.sessionId.localeCompare(b.session.sessionId);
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
      tops: sessions.filter((s) => !startedByListed(s)).sort(steady),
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
var MAX_DEPTH = 3;
var agentsByStarter = (sessions) => {
  const started = new Map;
  for (const session of sessions) {
    const starter = starterOf(session);
    if (starter === null)
      continue;
    const key = sessionKey(starter);
    const siblings = started.get(key);
    if (siblings)
      siblings.push(session);
    else
      started.set(key, [session]);
  }
  return started;
};
var agentsUnder = (started, parent, depth = 0) => (started.get(sessionKey(parent)) ?? []).flatMap((s) => [
  { session: s, depth: Math.min(depth, MAX_DEPTH) },
  ...agentsUnder(started, s.session, depth + 1)
]);
var agentTree = (sessions, parent) => agentsUnder(agentsByStarter(sessions), parent);
var groupAgents = (group, top) => top ? agentTree(group.sessions, top.session) : [];

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/index.ts
import { View } from "gpui-kit";
import { checking as checking3, nextCommand, panes as panes3, settings as settings2, terminals as terminals3 } from "herdr";

// packages/state/src/branch.ts
var parseStatus = (porcelain) => {
  const lines = porcelain.split(`
`).filter(Boolean);
  const header = (name) => lines.find((line) => line.startsWith(`# branch.${name} `))?.slice(`# branch.${name} `.length) ?? null;
  const head = header("head");
  const [ahead = 0, behind = 0] = (header("ab") ?? "").split(" ").map((n) => Math.abs(Number(n)) || 0);
  return {
    branch: head === null || head === "(detached)" ? null : head,
    head: (header("oid") ?? "").slice(0, 7),
    upstream: header("upstream"),
    ahead,
    behind
  };
};
var changeTotals = (files) => ({
  files: files.length,
  add: files.reduce((n, f) => n + f.add, 0),
  del: files.reduce((n, f) => n + f.del, 0)
});
var shortFolder = (directory, root) => {
  const trimmed = directory.replace(/\/+$/, "");
  if (trimmed === root.replace(/\/+$/, ""))
    return trimmed.split("/").at(-1) ?? trimmed;
  return trimmed.split("/").slice(-2).join("/");
};
var changesLabel = (c) => c.files === 0 ? "No changes" : `${c.files} file${c.files === 1 ? "" : "s"} changed`;
var branchLabel = (c) => c.branch ?? `detached at ${c.head}`;
var syncLabel = (c) => {
  const arrows = [c.ahead > 0 && `↑${c.ahead}`, c.behind > 0 && `↓${c.behind}`].filter(Boolean).join(" ");
  const upstream = c.upstream !== null ? arrows || "synced" : c.branch !== null ? "no upstream" : "";
  const base = c.base === null || c.commits === 0 ? "" : `${c.commits} ahead of ${c.base}`;
  return [upstream, base].filter(Boolean).join(" · ");
};

// packages/state/src/changed-files.ts
var statusOf = (letter) => letter === "A" || letter === "D" || letter === "U" ? letter : "M";
var statOf = (a, d) => ({ add: Number(a) || 0, del: Number(d) || 0, binary: a === "-" });
var lineCounts = (listing) => new Map([...listing.matchAll(/(.+?):(\d+)\n/gs)].map(([, path = "", lines]) => [path, Number(lines)]));
var changedFiles = (nameStatus, numstat, untracked) => {
  const stats = new Map;
  for (const entry of numstat.split("\x00")) {
    const [a = "", d = "", ...parts] = entry.split("\t");
    if (parts.length > 0)
      stats.set(parts.join("\t"), statOf(a, d));
  }
  const fields = nameStatus.split("\x00");
  const files = [];
  for (let i = 0;i + 1 < fields.length; i += 2) {
    const path = fields[i + 1];
    const stat = stats.get(path) ?? { add: 0, del: 0, binary: false };
    files.push({ path, status: statusOf(fields[i].charAt(0)), ...stat, fresh: false });
  }
  for (const { path, stat } of untracked) {
    files.push({ path, status: "A", ...stat, fresh: true });
  }
  return files.sort((a, b) => a.path.localeCompare(b.path));
};

// packages/state/src/git-refs.ts
var BASE_REFS = ["refs/remotes/origin/HEAD", "refs/remotes/origin/main", "refs/heads/main"];
var shortRef = (ref) => ref.replace(/^refs\/(heads|remotes)\//, "");
var compareBase = (forEachRef) => {
  const refs = new Map(forEachRef.split(`
`).filter(Boolean).map((line) => {
    const [name = "", target = ""] = line.split("\t");
    return [name, target];
  }));
  const base = refs.get(BASE_REFS[0]) || BASE_REFS.slice(1).find((ref) => refs.has(ref));
  return base ? shortRef(base) : null;
};

// apps/vibest-herdr-app-layout/src/shared/git-read.ts
import { exec } from "herdr";

// packages/state/src/content-search.ts
var CONTENT_LIMIT = 100;

// apps/vibest-herdr-app-layout/src/shared/git-search.ts
var READ = ["--no-optional-locks", "-c", "core.fsmonitor=false", "-c", "diff.autoRefreshIndex=false"];
var SEARCH = `export words="$1"; shift
exec 3>&1
status=$(exec 4>&1; { (
if [ "$1" = . ] && git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  exec git ${READ.join(" ")} grep --untracked --exclude-standard --no-color -IinFz -e "$words" -- .
fi
exec find "$@" \\( -name .git -o -name node_modules -o -name dist -o -name build -o -name target -o -name .turbo -o -name .next -o -name .cache \\) -prune -o -type f -exec sh -c 'exec grep -IHinF --null -e "$words" "$@"' grep {} +
); echo $? >&4; } | head -n ${CONTENT_LIMIT + 1} >&3)
exit "$status"`;

// apps/vibest-herdr-app-layout/src/shared/git-read.ts
var git = async (cwd, on, args) => {
  const r = await exec("git", [...READ, ...args], { cwd, on });
  if (r.code !== 0)
    throw new Error(r.stderr);
  return r.stdout;
};
var COUNT_LINES = `git "$@" ls-files --others --exclude-standard -z |
  LC_ALL=C xargs -0 grep -cIs -- '' /dev/null
true`;
var untrackedFiles = async (cwd, on) => {
  const [names, counted] = await Promise.all([
    git(cwd, on, ["ls-files", "--others", "--exclude-standard", "-z"]),
    exec("sh", ["-c", COUNT_LINES, "count", ...READ], { cwd, on })
  ]);
  const counts = lineCounts(counted.stdout);
  return names.split("\x00").filter(Boolean).map((path) => ({ path, stat: { add: counts.get(path) ?? 0, del: 0, binary: !counts.has(path) } }));
};
var readChanged = async (path, on, against, untracked) => {
  const [names, stats, fresh] = await Promise.all([
    git(path, on, ["diff", ...against, "--name-status", "-z", "--no-renames", "--"]),
    git(path, on, ["diff", ...against, "--numstat", "-z", "--no-renames", "--"]),
    untracked ? untrackedFiles(path, on) : []
  ]);
  return changedFiles(names, stats, fresh);
};
var readWorkContext = async (cwd, on) => {
  const [status, changed, refs] = await Promise.all([
    git(cwd, on, ["status", "--porcelain=v2", "--branch"]),
    readChanged(cwd, on, ["HEAD"], true).catch(() => []),
    git(cwd, on, ["for-each-ref", "--format=%(refname)%09%(symref)", ...BASE_REFS])
  ]);
  const base = compareBase(refs);
  const commits = base === null ? 0 : Number(await git(cwd, on, ["rev-list", "--count", `${base}..HEAD`, "--"]).catch(() => "0"));
  return { ...parseStatus(status), ...changeTotals(changed), base, commits: commits || 0 };
};

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared, shared } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/layout-tree.ts
var MAIN = "main";
var PROJECT_HOME = "project-home";
var RIGHT_STACK = "right-stack";
var RIGHT_PANEL = "right-panel";
var WORKSPACE = "workspace";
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
var updatePanelFocus = (current, mod, focused) => {
  const prev = current[mod] === true;
  if (prev === focused)
    return { next: current, changed: false };
  const next = {};
  for (const [key, value] of Object.entries(current)) {
    if (key !== mod && value === true)
      next[key] = true;
  }
  if (focused)
    next[mod] = true;
  return { next, changed: true };
};
var keepsPanelFocus = (mode) => panelVisibility(mode)[RIGHT_PANEL];
var anyPanelFocused = (map) => Object.values(map).some(Boolean);

// packages/state/src/project-tabs.ts
var PROJECT_TABS_MAX = 12;
var EMPTY_PROJECT_TAB_LIST = { entries: [], activeKey: null, mru: [] };
var EMPTY_PROJECT_TABS = { byProject: {} };
var sessionTabKey = (ref) => `session:${sessionKey(ref)}`;
var entryTabKey = (entry) => sessionTabKey(entry);
var isClosableEntry = (entry) => !(entry.topLevel && entry.running);
var projectTabList = (state, projectKey) => state.byProject[projectKey] ?? EMPTY_PROJECT_TAB_LIST;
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
var normalizeList = (raw, max) => {
  if (!raw || !Array.isArray(raw.entries))
    return null;
  const seen = new Set;
  const entries = [];
  for (const item of raw.entries) {
    if (!item || item.kind !== "session" || !item.environmentId || !item.sessionId || item.topLevel === undefined || item.running === undefined) {
      continue;
    }
    const entry = {
      kind: "session",
      environmentId: String(item.environmentId),
      sessionId: String(item.sessionId),
      title: String(item.title ?? ""),
      topLevel: item.topLevel,
      running: item.running
    };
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
  panels: jsonSlot("vibest.environment.panels", {}),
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
  openProjects: listSlot("vibest.open-projects"),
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
  homeEnvironment: "vibest.environment.home-environment",
  startAsked: "vibest.environment.start-asked",
  shownTab: "vibest.environment.shown-tab"
};

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared(FOCUS_KEY) ?? ""));
var setPanelFocus = (mod, focused) => {
  const current = readFocusMap();
  const { next, changed } = updatePanelFocus(current, mod, focused);
  if (!changed)
    return;
  setShared(FOCUS_KEY, anyPanelFocused(next) ? JSON.stringify(next) : "");
};
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared(FOCUS_KEY, "");
};
var markPanelClosedNow = () => {
  setShared(CLOSED_AT_KEY, String(Date.now()));
};

// packages/state/src/github-pull.ts
var githubPull = (url) => {
  const match = /^https?:\/\/github\.com\/([^/]+\/[^/]+)\/pull\/(\d+)(?:[/?#]|$)/i.exec(url);
  return match ? { repository: match[1].toLowerCase(), number: match[2] } : null;
};
var GITHUB = "github.com/";
var githubRepositories = (repositories) => repositories.flatMap(({ path, identity }) => identity?.startsWith(GITHUB) ? [{ path, name: identity.slice(GITHUB.length) }] : []);

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared5, shared as shared6, window as window3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window as window2 } from "herdr";
var liveLayout = () => {
  const raw = layout();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
};

// packages/state/src/project-space.ts
var TAB_PREFIX = "vibest-";
var local = (id) => id.slice(id.indexOf("/") + 1);
var projectSpace = (projectId) => `${TAB_PREFIX}${projectId}`;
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
import { checking, panes, shared as shared5, spaces as spaces2 } from "herdr";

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
  ["done", "Done"]
]);

// packages/state/src/issues.ts
var artifactHeading = (text) => /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(text)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim() ?? "";
var issueRow = (issue, links, mark) => {
  const title = mark(issue.title);
  const chips = [];
  for (const ref of issue.artifacts) {
    const rel = artifactRelPath(ref);
    if (rel !== null) {
      chips.push({
        name: `Open artifact ${rel}`,
        label: mark(links.headings.get(rel) || rel.split("/").pop() || rel),
        target: { type: "file", rel }
      });
    } else {
      const number = githubPull(ref)?.number;
      const label = number ? "#" + number : ref;
      chips.push({
        name: `${number ? "Open pull request" : "Open link"} ${label}`,
        label: mark(label),
        target: { type: number ? "pr" : "url", url: ref }
      });
    }
  }
  const statuses = [];
  let subtitle = issue.status === "todo" ? "Not started" : "";
  for (const ref of issue.sessions) {
    const key = sessionKey(ref);
    const session = links.live.get(key) ?? null;
    const past = links.past.get(key);
    const live = session?.away ? "Disconnected" : session && statusLabel(shownStatus(session));
    const state = live || (past?.state === "archived" ? "Archived" : "Stopped");
    if (session && !session.away)
      statuses.push(shownStatus(session));
    else if (past)
      subtitle = state;
    const name = session?.session.title || past?.title;
    const note = session || !past ? undefined : past.state === "archived" ? "This session is archived." : "This session is stopped. Send it a message with vibest send to resume it.";
    const subject = name && name !== ref.sessionId ? name : "Untitled session";
    chips.push({
      name: `${note ? "Session details" : "Open session"} ${subject}`,
      label: mark(name ? state + " · " + name : "Session"),
      target: { type: "session", session },
      note
    });
  }
  if (statuses.length)
    subtitle = statusLabel(loudest(statuses));
  const target = chips.find((c) => c.target.type === "file") ?? chips.find((c) => c.target.type === "pr") ?? chips.find((c) => c.target.type === "session" && c.target.session?.address);
  return {
    issue,
    title,
    subtitle,
    chips,
    target: target?.target
  };
};
var issueFold = (status, empty, filter) => {
  const key = filter.view === "board" ? "column-" + status : status;
  const folded = empty || !filter.query.trim() && isClosedIssue(status);
  return { key, folded: folded !== filter.flipped.has(key) };
};
var revealIssue = (panel, status) => {
  const flipped = new Set(panel.flipped);
  const { key, folded } = issueFold(status, false, { view: panel.issuesView, query: "", flipped });
  if (folded && !flipped.delete(key))
    flipped.add(key);
  return [...flipped];
};

class IssueDetails {
  live = new Map;
  past = new Map;
  headings = new Map;
  revisions = new Map;
  pastEvents;
  requestedHeadings = new Set;
  shownAt = 0;
  active = false;
  focused = false;
  show(shownAt, active, focused) {
    if (this.shownAt !== shownAt || active && !this.active || focused && !this.focused)
      this.requestedHeadings.clear();
    this.shownAt = shownAt;
    this.active = active;
    this.focused = focused;
  }
  setSessions(state) {
    this.live = new Map(state.sessions.map((s) => [sessionKey(s.session), s]));
    if (state.pastSessionEvents === this.pastEvents)
      return;
    for (const [key, event] of Object.entries(state.pastSessionEvents ?? {})) {
      if (this.pastEvents?.[key] !== event)
        this.past.delete(key);
    }
    this.pastEvents = state.pastSessionEvents;
  }
  reads(issues, filter) {
    const sessions = new Map;
    const files = new Set;
    for (const issue of issues) {
      if (filter.statuses.size && !filter.statuses.has(issue.status))
        continue;
      if (!filter.query.trim() && issueFold(issue.status, false, filter).folded)
        continue;
      const { issueId, updatedAt } = issue;
      const seen = this.revisions.get(issueId);
      const changed = seen !== undefined && seen !== updatedAt;
      this.revisions.set(issueId, updatedAt);
      for (const ref of issue.sessions) {
        const key = sessionKey(ref);
        if (this.live.has(key) || !changed && this.past.has(key))
          continue;
        if (!this.past.has(key))
          this.past.set(key, null);
        sessions.set(key, ref);
      }
      for (const ref of issue.artifacts) {
        const rel = artifactRelPath(ref);
        if (!rel || !changed && this.requestedHeadings.has(rel))
          continue;
        this.requestedHeadings.add(rel);
        files.add(rel);
      }
    }
    return { sessions, files };
  }
}
var issueResults = (issues, links, filter) => {
  const needle = filter.query.trim().toLowerCase();
  const hits = [];
  const groups = [];
  for (const status of ISSUE_ORDER) {
    if (filter.statuses.size && !filter.statuses.has(status))
      continue;
    const inGroup = issues.filter((item) => item.status === status);
    const unsearched = issueFold(status, inGroup.length === 0, filter);
    if (!needle && inGroup.length > 0 && unsearched.folded) {
      groups.push({ status, rows: [], count: inGroup.length, ...unsearched });
      continue;
    }
    const rows = [];
    const startOfGroup = hits.length;
    for (const issue of inGroup.sort((a, b) => a.number - b.number)) {
      const before = hits.length;
      const row = issueRow(issue, links, (value) => {
        const matches = [];
        if (needle) {
          const text = value.toLowerCase();
          for (let start = text.indexOf(needle);start >= 0; start = text.indexOf(needle, start + needle.length)) {
            matches.push({ start, end: start + needle.length, index: hits.length });
            hits.push(issue);
          }
        }
        return { value, matches };
      });
      if (!needle || hits.length > before)
        rows.push(row);
    }
    if (rows.length === 0 && filter.view === "list")
      continue;
    const fold = issueFold(status, rows.length === 0, filter);
    if (fold.folded)
      hits.length = startOfGroup;
    groups.push({ status, rows, count: rows.length, ...fold });
  }
  return { groups, hits };
};

// packages/state/src/asked.ts
var ACTIONS = new Map([
  ["command", "Run a command"],
  ["edit", "Edit a file"],
  ["read", "Read a file"],
  ["search", "Search"],
  ["web", "Access the web"],
  ["agent", "Start an agent"]
]);

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var HUB_PAGES = ["attention", "automation"];

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared3, shared as shared3, spaces } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/view-state.ts
import { setShared as setShared2, shared as shared2 } from "herdr";
var storedAt = (key) => {
  const value = shared2(key);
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
      setShared2(slot.key, slot.serialize(value));
    },
    setIfChanged: (value) => {
      const next = slot.serialize(value);
      if (next !== storedAt(slot.key))
        setShared2(slot.key, next);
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
  foldedMachines: kept(VIEW.foldedMachines),
  openProjects: kept(VIEW.openProjects),
  recentProjects: kept(VIEW.recentProjects),
  recentPlaces: kept(VIEW.recentPlaces)
};

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
var SYNC_KEY = SIGNAL.projectTabsSync;
var readProjectTabs = () => viewState.projectTabs.get();
var activeFocus = () => resolveActiveFocus(focused(), spaces());
var mainPage = () => {
  const value = shared3(SIGNAL.starting);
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
import { appHome, home, readTextFile, setShared as setShared4, shared as shared4, terminals } from "herdr";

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
  constructor(tag, message, reason, action, actionBy) {
    super(message);
    this.tag = tag;
    this.reason = reason;
    this.action = action;
    this.actionBy = actionBy;
  }
}
var refusalFrom = (status, body) => new VibestdError(body?._tag ?? "", body?.message ?? `vibestd answered ${status}`, body?.reason, body?.action, body?.actionBy);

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
  "harness.list": ["GET", "/api/harness"],
  "harness.models": ["GET", "/api/harness/:harness/model"],
  "issue.create": ["POST", "/api/issue"],
  "issue.get": ["GET", "/api/issue/:issueId"],
  "issue.list": ["GET", "/api/issue"],
  "issue.update": ["PATCH", "/api/issue/:issueId"],
  "environment.list": ["GET", "/api/environment"],
  "project.add": ["POST", "/api/project/location"],
  "project.archive": ["POST", "/api/project/:projectId/archive"],
  "project.current": ["GET", "/api/project/current"],
  "project.list": ["GET", "/api/project"],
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
var everyPage = async (page, cursor) => {
  const current = await page(cursor);
  const rest = current?.cursor.next === undefined ? [] : await everyPage(page, current.cursor.next);
  return [...current?.data ?? [], ...rest];
};
var updateIssue = async ({ issueId, projectId }, environmentId, payload) => {
  await call("issue.update", { params: { issueId }, projectId, environmentId, payload });
};
var linkedSession = async ({ sessionId, environmentId }) => (await call("session.get", { params: { sessionId }, environmentId }))?.session;
var projectIssues = (projectId, environmentId) => everyPage((cursor) => call("issue.list", { query: { limit: "500", cursor }, projectId, environmentId }));
var projectSnapshot = async (projectId, environmentId, machine) => {
  const [issues, info] = await Promise.all([
    projectIssues(projectId, environmentId),
    call("project.current", { projectId, environmentId })
  ]);
  const directory = info?.directory;
  const notes = machine === undefined || directory === undefined ? undefined : await readTextFile(projectNotesPath(directory), { on: machine });
  return { issues, info, notes };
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
    const raw = String(shared4(STATE) ?? "");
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
    const raw = String(shared4(HARNESSES) ?? "");
    if (raw !== this.listsRaw) {
      this.listsRaw = raw;
      this.lists = harnessListsOf(raw);
    }
    return this.lists;
  }
  get issues() {
    const raw = String(shared4(ISSUES) ?? "");
    if (raw !== this.issuesRaw) {
      this.issuesRaw = raw;
      this.issueList = issuesOf(raw);
    }
    return this.issueList;
  }
  get replies() {
    const raw = String(shared4(REPLIES) ?? "");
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
var hubPage = () => HUB_PAGES.find((page) => page === shared5(SIGNAL.hubPage)) ?? null;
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
  return places.find((p) => p.environmentId === shared5(SIGNAL.homeEnvironment)) ?? places[0];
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

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
var readPanel = (key = panelProject().key) => projectPanel(viewState.panels.get(), key);
var panelShownAt = () => Number(shared6(SIGNAL.panelShownAt) ?? 0);
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch));
};
var panelOpen = (child) => {
  const root = liveLayout();
  return findNode(root, WORKSPACE)?.active === "project-view" && findNode(root, RIGHT_PANEL)?.hidden !== true && findNode(root, RIGHT_STACK)?.active === child;
};
var panelShows = (child) => Boolean(window3()?.visible) && panelOpen(child);
var setPanelMode = (mode) => {
  if (!keepsPanelFocus(mode))
    clearPanelFocus();
  const root = liveLayout();
  for (const [id, visible] of Object.entries(panelVisibility(mode))) {
    if (Boolean(findNode(root, id)?.hidden) === visible)
      run(visible ? "layout.show" : "layout.hide", { id });
  }
};
var showItem = (item, keep = false, key) => {
  if (isInspectorTab(item))
    setShared5(SIGNAL.panelShownAt, String(Date.now()));
  updatePanel(openItem(readPanel(key), item, keep), key);
  if (panelMode(liveLayout()) === "chat")
    setPanelMode("panel");
};
var showPanelTab = (tab) => showItem(tab);
var showPanelFile = (file, keep = false) => showItem(file, keep);
var showPanelIssue = (issueId, key) => {
  setShared5(SIGNAL.panelIssue, issueId);
  showItem("issues", false, key);
  if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
    setPanelMode("split");
};
var takePanelIssue = () => {
  const issueId = shared6(SIGNAL.panelIssue);
  if (!issueId)
    return null;
  setShared5(SIGNAL.panelIssue, null);
  return String(issueId);
};
var showPanelPull = (url, on) => {
  const ref = githubPull(url);
  if (ref)
    showPanelFile({ path: url, on, pull: { number: Number(ref.number), state: "open" } });
};
var closePanelItem = (item) => updatePanel(closeItem(readPanel(), item));
var closeActivePanelTab = () => {
  const panel = findNode(liveLayout(), RIGHT_PANEL);
  if (!panel || panel.hidden)
    return false;
  closePanelItem(readPanel().active);
  return true;
};

// apps/vibest-herdr-app-layout/src/shared/pinned-terminals.ts
var isPinned = ({ labels }) => Boolean(labels?.["herdr.pinned"]);
var pinnedTerminals = (all) => new Set(all.flatMap((terminal) => isPinned(terminal) ? [terminal.address] : []));

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";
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
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var hoverOnGround = (t) => `${t.foreground}0f`;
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
  return colors;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/context.ts
var REFRESH_MS = 1e4;
var folderOf = ({ directory, on }) => `${on ?? ""}\x00${directory}`;

class WorkContextState {
  read;
  where = null;
  failed = false;
  at = 0;
  loading = false;
  answers = new Map;
  constructor(read) {
    this.read = read;
  }
  get context() {
    return this.where?.git ? this.answers.get(folderOf(this.where)) ?? null : null;
  }
  follow(where, cx) {
    const moved = where?.directory !== this.where?.directory || where?.on !== this.where?.on || where?.git !== this.where?.git;
    if (moved) {
      this.where = where;
      this.failed = false;
      this.at = 0;
    }
    const shown = this.where;
    if (shown === null || !shown.git || this.loading || Date.now() - this.at < REFRESH_MS)
      return;
    this.loading = true;
    this.at = Date.now();
    cx.spawn(async (task) => {
      try {
        this.answers.set(folderOf(shown), await this.read(shown.directory, shown.on));
        if (this.where === shown)
          this.failed = false;
      } catch {
        if (this.where === shown)
          this.failed = true;
      }
      this.loading = false;
      task.notify();
    });
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-state.ts
import { InputState, ScrollHandle } from "gpui-base";
import { notify, readTextFile as readTextFile2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/file-editor.ts
import { EditorState, TextView, v_flex } from "gpui-base";
import { theme as theme2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var SECTION = 13;
var BODY = 14;
var META = 12;

// apps/vibest-herdr-app-layout/src/shared/file-editor.ts
var markdownView = (id, text, color, size) => v_flex().id(`${id}-scroll`).size_full().min_h(0).overflow_y_scrollbar().px(20).py(16).text_size(size).text_color(color).child(TextView.markdown(id, text).selectable(true));
var isMarkdown = (path) => /\.(md|markdown|mdx)$/i.test(path);
var LANG = new Map([
  ["ts", "js"],
  ["tsx", "js"],
  ["mts", "js"],
  ["cts", "js"],
  ["jsx", "js"],
  ["mjs", "js"],
  ["cjs", "js"],
  ["toml", "yaml"],
  ["yml", "yaml"],
  ["jsonc", "json"],
  ["svelte", "html"],
  ["vue", "html"],
  ["md", "markdown"],
  ["markdown", "markdown"],
  ["mdx", "markdown"],
  ["zsh", "bash"],
  ["sh", "bash"]
]);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-state.ts
class IssueState {
  cx;
  search = InputState.new({ placeholder: "Search issues" });
  statusSearch = InputState.new({ placeholder: "Set status" });
  filterSearch = InputState.new({ placeholder: "Filter statuses" });
  rename = InputState.new();
  statuses = new Set;
  scroll = ScrollHandle.new();
  columns = new Map(ISSUE_ORDER.map((status) => [status, ScrollHandle.new()]));
  menu = "";
  editing = null;
  inputFocused = false;
  match = 0;
  count = 0;
  reveal = false;
  away = false;
  projectId = "";
  environmentId = "";
  pullMachine;
  pending = null;
  marked = null;
  memberKey = "";
  details = new IssueDetails;
  searchFolds = new Set;
  constructor(cx) {
    this.cx = cx;
    for (const input of [this.search, this.rename, this.statusSearch, this.filterSearch]) {
      input.on("focus", (_, focused) => {
        this.inputFocused = true;
        focused.notify();
      });
      input.on("blur", (_, blurred) => {
        this.inputFocused = false;
        if (input === this.rename)
          this.editing = null;
        blurred.notify();
      });
    }
    this.search.on("change", (_, changed) => {
      this.marked = null;
      this.searchFolds.clear();
      this.match = 0;
      this.reveal = true;
      changed.notify();
    });
    this.search.on("submit", (event, submitted) => {
      if (!this.count)
        return;
      this.match = (this.match + (event.shift ? -1 : 1) + this.count) % this.count;
      this.reveal = true;
      submitted.notify();
    });
    this.statusSearch.on("change", (_, changed) => changed.notify());
    this.filterSearch.on("change", (_, changed) => changed.notify());
    this.rename.on("submit", (_, submitted) => {
      const title = this.rename.value().trim();
      if (!this.editing || !title)
        return;
      if (title !== this.editing.title)
        this.save(this.editing, { title });
      this.editing = null;
      submitted.notify();
    });
  }
  close() {
    this.search.release();
    this.statusSearch.release();
    this.filterSearch.release();
    this.rename.release();
    this.scroll.release();
    for (const scroll of this.columns.values())
      scroll.release();
  }
  setMenu(id, cx) {
    this.menu = id;
    this.statusSearch.set_value("");
    this.filterSearch.set_value("");
    cx.notify();
  }
  startRename(issue, cx) {
    this.setMenu("", cx);
    this.editing = issue;
    this.rename.set_value(issue.title);
    this.rename.set_selected_range({ start: 0, end: issue.title.length });
    this.rename.focus();
  }
  follow(bundle, panel) {
    this.pending = takePanelIssue() ?? this.pending;
    if (!this.pending)
      return panel.flipped;
    const found = bundle.issues.find((issue) => issue.issueId === this.pending);
    if (!found)
      return panel.flipped;
    const flipped = revealIssue(panel, found.status);
    updatePanel({ flipped }, bundle.memberKey);
    this.search.set_value("");
    this.statuses.clear();
    this.marked = this.pending;
    this.pending = null;
    this.reveal = true;
    return flipped;
  }
  save(issue, payload) {
    const environmentId = this.environmentId;
    this.cx.spawn(async () => {
      await updateIssue(issue, environmentId, payload).catch(() => {
        notify({ title: "Couldn't update I-" + issue.number, level: "error" });
      });
    });
  }
  sync(member, bundle, state, canRead, filter, focused) {
    this.pullMachine = githubRepositories(member.project.project.repositories).length ? member.machine : undefined;
    this.projectId = member.project.project.projectId;
    this.away = isDisconnected(state, member.environmentId);
    if (this.memberKey !== bundle.memberKey) {
      this.memberKey = bundle.memberKey;
      this.environmentId = bundle.environmentId;
      this.menu = "";
      this.editing = null;
      this.details = new IssueDetails;
    }
    const details = this.details;
    details.show(panelShownAt(), window.is_window_active(), focused);
    details.setSessions(state);
    if (!canRead)
      return;
    const { sessions, files } = details.reads(bundle.issues, filter);
    for (const [key, ref] of sessions) {
      this.cx.spawn(async (task) => {
        const session = await linkedSession(ref).catch(() => {
          return;
        });
        if (!session)
          return;
        details.past.set(key, { title: session.title, state: session.state });
        task.notify();
      });
    }
    const folder = bundle.info?.artifacts;
    const on = member.machine;
    const docs = [...files].filter(isMarkdown);
    if (folder && on !== undefined && docs.length)
      this.cx.spawn(async (task) => {
        await Promise.all(docs.map(async (rel) => {
          const text = await readTextFile2(`${folder}/${rel}`, { on }).catch(() => null);
          if (text !== null)
            details.headings.set(rel, artifactHeading(text));
        }));
        task.notify();
      });
  }
}

// packages/state/src/library.ts
var libraryEntries = (output) => output.split(`
`).flatMap((line) => {
  const match = /^([df]) (\d+) (\d+) (.+)$/.exec(line);
  return match ? [{ path: match[4], dir: match[1] === "d", size: Number(match[2]), modified: Number(match[3]) * 1000 }] : [];
});
var recentFiles = (entries) => cap(entries.filter((e) => !e.dir).sort((a, b) => b.modified - a.modified), 5).shown;
var folderKey = (path) => `library:${path}`;
var sortBy = (sort, column) => ({
  column,
  descending: sort.column === column ? !sort.descending : column !== "name"
});
var libraryRows = (entries, expanded, { column, descending }) => {
  const children = new Map;
  for (const entry of entries) {
    const parent = entry.path.slice(0, Math.max(0, entry.path.lastIndexOf("/")));
    const list = children.get(parent) ?? [];
    list.push(entry);
    children.set(parent, list);
  }
  const rows = [];
  const visit = (path) => {
    const list = children.get(path) ?? [];
    list.sort((a, b) => {
      if (a.dir !== b.dir)
        return a.dir ? -1 : 1;
      const delta = column === "name" || column === "size" && a.dir ? 0 : a[column] - b[column];
      return (descending ? -1 : 1) * (delta || a.path.localeCompare(b.path));
    });
    for (const entry of list) {
      rows.push(entry);
      if (entry.dir && expanded.has(folderKey(entry.path)))
        visit(entry.path);
    }
  };
  visit("");
  return rows;
};
var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var modifiedDate = (time) => {
  const date = new Date(time);
  return `${months[date.getMonth()]} ${date.getDate()}`;
};
var fileSize = (bytes) => {
  if (bytes < 1024)
    return `${bytes} B`;
  const unit = bytes < 1024 ** 2 ? 1 : bytes < 1024 ** 3 ? 2 : 3;
  return `${Number((bytes / 1024 ** unit).toFixed(1))} ${["B", "KB", "MB", "GB"][unit]}`;
};

// packages/state/src/markdown.ts
var markdownDocument = (text) => {
  const header = /^---[ \t]*\r?\n([\s\S]*?\n)---[ \t]*(?:\r?\n|$)/.exec(text);
  const body = header ? text.slice(header[0].length) : text;
  const title = /^title:[ \t]*(.+)$/im.exec(header?.[1] ?? "")?.[1]?.trim().replace(/^(["'])(.*)\1$/, "$2");
  const heading = /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(body)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim();
  return { body, title: title || heading };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/library.ts
import { h_flex as h_flex3, v_flex as v_flex2 } from "gpui-base";
import { div as div4, svg as svg5 } from "gpui-kit";
import { exec as exec2, readTextFile as readTextFile3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};
var withControlNames = (rows, title) => {
  const totals = new Map;
  const seen = new Map;
  const names = rows.map(title);
  for (const name of names)
    totals.set(name, (totals.get(name) ?? 0) + 1);
  return rows.map((row, index) => {
    const name = names[index];
    const ordinal = (seen.get(name) ?? 0) + 1;
    seen.set(name, ordinal);
    return { ...row, controlName: totals.get(name) === 1 ? name : `${name} (${ordinal})` };
  });
};
var placeLabel = (environmentId, label) => label === environmentId ? undefined : label?.replace(` (${environmentId})`, "");
var sessionName = (session, label) => {
  const title = session.title === session.sessionId ? "Untitled session" : session.title;
  return controlName(title, undefined, placeLabel(session.environmentId, label));
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
import { div } from "gpui-kit";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);
var oneLine = (text) => div().min_w(0).truncate().child(text);
var readableLine = (id, text, name = text) => button(id, name).role("label").tab_stop(false).min_w(0).child(oneLine(text));

// packages/state/src/file-meta.ts
var libraryRoots = [
  ProjectFolder.notes,
  ProjectFolder.preferences,
  ProjectFolder.artifacts,
  ProjectFolder.memory
];
var IMAGE_EXTS = new Set(["png", "jpg", "jpeg", "gif", "webp", "svg"]);
var SHELL_NAMES = new Set([".zshrc", ".zprofile", ".zshenv", ".bashrc", ".bash_profile", ".profile"]);
var CONFIG_NAMES = new Set(["dockerfile", "makefile", ".env"]);
var EXT_VISUALS = new Map([
  ["ts", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["tsx", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["mts", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["cts", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["js", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["jsx", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["mjs", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["cjs", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["py", { kind: "badge", badge: "PY", color: "ansi4" }],
  ["pyi", { kind: "badge", badge: "PY", color: "ansi4" }],
  ["rs", { kind: "badge", badge: "RS", color: "ansi1" }],
  ["go", { kind: "badge", badge: "GO", color: "ansi6" }],
  ["json", { kind: "badge", badge: "{}", color: "ansi3" }],
  ["jsonc", { kind: "badge", badge: "{}", color: "ansi3" }],
  ["json5", { kind: "badge", badge: "{}", color: "ansi3" }],
  ["md", { kind: "badge", badge: "MD", color: "ansi5" }],
  ["markdown", { kind: "badge", badge: "MD", color: "ansi5" }],
  ["mdx", { kind: "badge", badge: "MD", color: "ansi5" }],
  ["sh", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["zsh", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["bash", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["fish", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["toml", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["yaml", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["yml", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["ini", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["conf", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["env", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["css", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["scss", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["sass", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["less", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["html", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["htm", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["vue", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["svelte", { kind: "badge", badge: "UI", color: "ansi5" }]
]);
var IMAGE_VISUAL = { kind: "image", badge: null, color: "ansi5" };
var FALLBACK_VISUAL = { kind: "file", badge: null, color: "muted" };
var extensionOf = (nameOrPath) => {
  const base = (nameOrPath.split("/").pop() ?? nameOrPath).toLowerCase();
  const dot = base.lastIndexOf(".");
  return dot > 0 ? base.slice(dot + 1) : "";
};
var fileVisual = (nameOrPath) => {
  const base = (nameOrPath.split("/").pop() ?? nameOrPath).toLowerCase();
  if (SHELL_NAMES.has(base))
    return { kind: "badge", badge: "$_", color: "ansi2" };
  if (CONFIG_NAMES.has(base) || base.startsWith(".env."))
    return { kind: "badge", badge: "CFG", color: "ansi6" };
  const ext = extensionOf(base);
  if (IMAGE_EXTS.has(ext))
    return IMAGE_VISUAL;
  return EXT_VISUALS.get(ext) ?? FALLBACK_VISUAL;
};
var MARK_PRIORITY = new Map([
  ["U", 4],
  ["D", 3],
  ["M", 2],
  ["A", 1]
]);
var MUTED_ENTRIES = new Set(["node_modules", "dist", "build", "target", ".turbo", ".next", ".cache", ".DS_Store"]);

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
import { h_flex as h_flex2 } from "gpui-base";
import { svg as svg3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { svg as svg2 } from "gpui-kit";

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
var PANEL_INSET = 6;
var CARD_INSET_X = 12;
var CARD_INSET_Y = 6;
var CONTROL_INSET_X = 8;
var TAG_INSET_X = 6;
var SECTION_GAP = 8;
var CARD_STACK_GAP = 4;
var CARD_PART_GAP = 4;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var ROW_HEIGHT = 24;
var MENU_ROW_H = 30;
var HEADING_HEIGHT = 28;
var CARD_ROW_HEIGHT = 36;
var TAG_HEIGHT = 20;
var COLUMN_WIDTH = 220;
var panelDivider = (t, el, edge = "bottom") => (edge === "left" ? el.border_l(1) : el.border_b(1)).border_color(t.border);
var hoverFill = (t) => `${t.border}80`;
var raisedSurface = (t, el) => el.rounded(RADIUS).border(1).border_color(t.border).bg(t.selected);

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div as div2, image, svg } from "gpui-kit";
var RADIUS_RATIO = 0.28;
var GLYPH_RATIO = 0.6;
var FILLS = new Map([
  ["claude", "#d97757"],
  ["codex", "#000000"],
  ["grok", "#000000"],
  ["pi", "#000000"],
  ["opencode", "#000000"],
  ["antigravity", "#3186ff"],
  ["gemini", "#4893fc"],
  ["amp", "#f34e3f"],
  ["goose", "#000000"],
  ["kimi", "#1783ff"],
  ["copilot", "#000000"],
  ["cursor", "#000000"],
  ["kiro", "#9046ff"],
  ["qoder", "#000000"],
  ["crush", "#ff388b"],
  ["shell", "#1f1f1f"]
]);
var GLYPHS = new Map([["shell", "#4ade80"]]);
var AGENT = "#64748b";
var toolName = (path) => path.slice(path.lastIndexOf("/") + 1).replace(/\.svg$/, "");
var tileRadius = (size) => Math.round(size * RADIUS_RATIO);
var tile = (size, fill, content) => {
  const radius = tileRadius(size);
  return h_flex().relative().size(size).flex_none().items_center().justify_center().rounded(radius).bg(fill).border(1).border_color("#0000001f").shadow_xs().child(content).child(div2().absolute().top(0).left(0).right(0).h(size / 2).rounded_t(radius - 1).bg("#ffffff2e"));
};
var toolTile = (path, size) => {
  const glyph = Math.round(size * GLYPH_RATIO);
  if (!path.endsWith(".svg"))
    return tile(size, "#ffffff", image(path).size(glyph));
  const name = toolName(path);
  return tile(size, FILLS.get(name) ?? AGENT, svg(path).size(glyph).text_color(GLYPHS.get(name) ?? "#ffffff"));
};

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var HIT_BOX = 24;
var CHROME_ICON = 16;
var INLINE_ICON = 14;
var icon = (name) => name.endsWith(".svg") ? name : `mods/workspace-chrome/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.border)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
var tint = (hex, alpha) => hex.length === 7 ? `${hex}${alpha}` : hex;
var fileBadge = (t, nameOrPath, compact = false) => {
  const visual = fileVisual(nameOrPath);
  const color = t[visual.color] ?? t.muted;
  if (visual.kind === "badge" && visual.badge !== null) {
    return h_flex2().min_w(compact ? 26 : 28).h(compact ? 18 : 20).px(3).flex_none().items_center().justify_center().rounded(RADIUS_SMALL).bg(tint(color, "1f")).text_color(color).text_size(META).font_bold().child(visual.badge);
  }
  if (visual.kind === "image") {
    return h_flex2().min_w(compact ? 26 : 28).h(compact ? 18 : 20).px(3).flex_none().items_center().justify_center().rounded(RADIUS_SMALL).bg(tint(color, "1f")).text_color(color).text_size(META).font_bold().child("IMG");
  }
  return h_flex2().w(compact ? 26 : 28).h(compact ? 18 : 20).flex_none().items_center().justify_center().child(svg3("mods/files/file.svg").size(INLINE_ICON).flex_none().text_color(color));
};

// apps/vibest-herdr-app-layout/src/shared/row-list.ts
import { Scrollbar, v_virtual_list, VirtualListScrollHandle } from "gpui-base";
import { div as div3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/row-selection.ts
class RowSelection {
  keyOf;
  takes;
  rows = [];
  index = 0;
  constructor(keyOf, takes = () => true) {
    this.keyOf = keyOf;
    this.takes = takes;
  }
  get row() {
    return this.rows[this.index];
  }
  follow(rows) {
    if (rows === this.rows)
      return;
    const key = this.row && this.keyOf(this.row);
    this.rows = rows;
    const kept = key === undefined ? -1 : rows.findIndex((row) => this.keyOf(row) === key);
    if (kept < 0)
      this.index = 0;
    this.select(Math.max(kept, 0));
  }
  restart() {
    this.rows = [];
  }
  select(index) {
    const wanted = Math.max(0, Math.min(index, this.rows.length - 1));
    const step = wanted < this.index ? -1 : 1;
    for (let at = wanted;at >= 0 && at < this.rows.length; at += step) {
      if (this.takes(this.rows[at])) {
        this.index = at;
        return;
      }
    }
  }
  pick(key) {
    const index = this.rows.findIndex((row) => this.keyOf(row) === key && this.takes(row));
    if (index >= 0)
      this.index = index;
    return this.rows[index];
  }
}

// apps/vibest-herdr-app-layout/src/shared/row-list.ts
class RowList {
  handle;
  scroll = VirtualListScrollHandle.new();
  selection;
  clicks = 0;
  constructor(handle, keyOf, takes) {
    this.handle = handle;
    this.selection = new RowSelection(keyOf, takes);
  }
  get row() {
    return this.selection.row;
  }
  restart() {
    this.selection.restart();
  }
  get focused() {
    return this.handle.is_focused();
  }
  close() {
    this.handle.release();
    this.scroll.release();
  }
  onKeyDown(e, activate, cx) {
    const { selection } = this;
    const { row } = selection;
    if (row === undefined || !["up", "down", "enter"].includes(e.keystroke))
      return;
    cx.stop_propagation();
    if (e.key === "enter")
      activate(row, cx, false);
    else
      selection.select(selection.index + (e.key === "down" ? 1 : -1));
    this.scroll.scroll_to_item(selection.index);
    cx.notify();
  }
  view(t, { id, label, rows, height, draw, isOpen, activate, menu, marked }) {
    const { selection } = this;
    const fresh = selection.rows.length === 0 && rows.length > 0;
    selection.follow(rows);
    if (fresh)
      this.scroll.scroll_to_item(0);
    const selected = marked || this.focused ? selection.row : undefined;
    return div3().id(`${id}-rows`).role("list_box").accessibility_label(label).track_focus(this.handle).tab_index(0).on_key_down((e, cx) => this.onKeyDown(e, activate, cx)).on_mouse_down("left", (e) => {
      this.clicks = e.click_count;
    }).relative().flex_1().min_h(0).child(v_virtual_list(id, rows.length, height, (index) => selection.keyOf(rows[index]), ({ start, end }) => rows.slice(start, end).map((row) => draw(row).map((el) => !selection.takes(row) ? el : isOpen?.(row) ? el.bg(t.border) : el.when(row === selected, (on) => on.bg(t.hover)).hover((s) => s.bg(t.hover))).role("list_box_option").aria_selected(row === selected).when(row === selected, (el) => el.aria_active_descendant()))).size_full().track_scroll(this.scroll).on_item_click((key, cx) => {
      const row = selection.pick(key);
      if (row === undefined)
        return;
      this.handle.focus();
      activate(row, cx, this.clicks === 2);
      cx.notify();
    }).when(menu !== undefined, (el) => el.on_item_secondary_click((key, _e, cx) => {
      const row = selection.pick(key);
      if (row === undefined)
        return;
      cx.stop_propagation();
      menu(row);
    }))).child(Scrollbar.vertical(id).absolute().inset_0());
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/library-files.ts
var LIST_FILES = `[ -e "$1" ] || exit 0
cd "$1" || exit 1
depth=$2
shift 2
for path do
  [ -e "$path" ] || continue
  if [ "$(uname)" = Darwin ]; then
    find "$path" $depth -type d -exec stat -f 'd %z %m %N' {} + -o -type f -exec stat -f 'f %z %m %N' {} +
  else
    find "$path" $depth -type d -exec stat -c 'd %s %Y %n' {} + -o -type f -exec stat -c 'f %s %Y %n' {} +
  fi
done`;
var FILES_FIRST_THEN_NEWEST = "LC_ALL=C sort -s -k1,1r -k3,3nr";
var NEWEST_FILES = `( ${LIST_FILES} ) | ${FILES_FIRST_THEN_NEWEST} | head -n 5`;
var ANY_DEPTH = "";
var ITSELF = "-maxdepth 0";
var DIRECTLY_IN_IT = "-mindepth 1 -maxdepth 1";
var TOP = "";

class LibraryFiles {
  run;
  where;
  sort;
  recent = [];
  rows = [];
  message = LOADING;
  folders = new Map;
  open = new Set;
  openPaths = "";
  constructor(run, where, sort) {
    this.run = run;
    this.where = where;
    this.sort = sort;
  }
  follow(flipped) {
    const prefix = folderKey(TOP);
    const paths = [TOP, ...[...flipped].flatMap((key) => key.startsWith(prefix) ? [key.slice(prefix.length)] : [])];
    const openPaths = JSON.stringify(paths);
    if (openPaths === this.openPaths)
      return null;
    this.openPaths = openPaths;
    this.open = flipped;
    return () => this.readFolders(paths.filter((path) => !this.folders.has(path)));
  }
  async readRecent() {
    this.recent = recentFiles(await this.read(NEWEST_FILES, ANY_DEPTH, libraryRoots));
  }
  sortBy(sort) {
    this.sort = sort;
    this.arrange();
  }
  async readFolders(paths) {
    await Promise.all(paths.map(async (path) => {
      this.folders.set(path, path === TOP ? await this.read(LIST_FILES, ITSELF, libraryRoots) : await this.read(LIST_FILES, DIRECTLY_IN_IT, [path]));
    }));
    this.arrange();
  }
  arrange() {
    this.rows = libraryRows([...this.folders.values()].flat(), this.open, this.sort);
    this.message = this.rows.length === 0 ? "No project files yet." : "";
  }
  async read(script, depth, paths) {
    const { directory, on } = this.where;
    const r = await this.run("sh", ["-c", script, "library", directory, depth, ...paths], { on });
    if (r.code !== 0)
      throw new Error(r.stderr);
    return libraryEntries(r.stdout);
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/panel-parts.ts
import { svg as svg4 } from "gpui-kit";
var statusIcon = (t, status, size = CHROME_ICON) => svg4(`mods/vibest-agents/status-${status}.svg`).size(size).flex_none().text_color(t[issueTone(status)] ?? t.muted);
var paneText = (t, text) => readable("panel-note", text).p(PANEL_INSET).text_size(BODY).text_color(t.muted);
var noProject = (t) => paneText(t, NO_PROJECT);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/library.ts
var HEAD_HEIGHT = 36;
var ROW_HEIGHT2 = 40;
var LEAST_ROWS = 4;
var thumbnails = async (where, recent) => {
  const previews = new Map;
  await Promise.all(recent.map(async (entry) => {
    if (!isMarkdown(entry.path) || entry.size > 1024 * 1024)
      return;
    const text = await readTextFile3(where.directory + "/" + entry.path, { on: where.on }).catch(() => null);
    if (text) {
      const { title, body } = markdownDocument(text);
      previews.set(entry.path, title || cut(body.trim(), 120));
    }
  }));
  return previews;
};
var metadata = (t, size, date) => h_flex3().flex_none().text_size(META).text_color(t.muted).child(div4().w(76).child(size)).child(div4().w(80).text_right().child(date));

class Library {
  files;
  previews = new Map;
  sort = { column: "name", descending: false };
  list;
  constructor(handle) {
    this.list = new RowList(handle, (entry) => entry.path);
  }
  follow(directory, on, flipped, cx) {
    if (!directory || on === undefined) {
      this.files = undefined;
      return;
    }
    if (this.files?.where.directory !== directory || this.files.where.on !== on) {
      this.files = new LibraryFiles(exec2, { directory, on }, this.sort);
      this.previews.clear();
      this.showRecent(this.files, cx);
    }
    const files = this.files;
    const read = files.follow(flipped);
    if (read)
      this.show(files, cx, read);
  }
  show(files, cx, read) {
    cx.spawn(async (task) => {
      await read(task).catch(() => {
        files.message = "Couldn't read the project folder";
      });
      task.notify();
    });
  }
  showRecent(files, cx) {
    this.show(files, cx, async (task) => {
      await files.readRecent();
      task.notify();
      const previews = await thumbnails(files.where, files.recent);
      if (this.files === files)
        this.previews = previews;
    });
  }
  heading(column, label) {
    const active = this.sort.column === column;
    const arrow = this.sort.descending ? " ↓" : " ↑";
    return button("library-" + column, "Sort by", label).selected(active).when(column === "name", (el) => el.flex_1().min_w(0)).cursor_pointer().on_click((_e, cx) => {
      this.sort = sortBy(this.sort, column);
      this.files?.sortBy(this.sort);
      cx.notify();
    }).child(label + (active ? arrow : ""));
  }
  card(t, entry, open) {
    const name = fileName(entry.path);
    const preview = this.previews.get(entry.path);
    const kind = isMarkdown(name) ? "Markdown" : name.split(".").pop()?.toUpperCase();
    return button("recent-" + entry.path, "Open recent", entry.path).v_flex().items_stretch().w(168).flex_none().gap(6).cursor_pointer().tooltip(entry.path).on_click(() => open(entry.path)).child(v_flex2().h(144).p(10).rounded(RADIUS).bg(t.hover).hover((s) => s.bg(t.border)).overflow_hidden().child(v_flex2().size_full().p(10).bg(t.background).rounded(RADIUS).overflow_hidden().text_size(META).when(preview !== undefined, (el) => el.child(preview ?? "")).when(!preview, (el) => el.justify_center().items_center().child(fileBadge(t, name))))).child(div4().truncate().child(name)).child(div4().text_color(t.muted).text_size(META).truncate().child(kind + " · " + modifiedDate(entry.modified)));
  }
  row(t, entry, expanded) {
    const depth = entry.path.split("/").length - 1;
    return h_flex3().id(folderKey(entry.path)).accessibility_label(controlName(entry.dir ? expanded ? "Collapse" : "Expand" : "Open", entry.path)).w_full().h(ROW_HEIGHT2).flex_none().pl(10 + depth * 16).pr(10).gap(6).items_center().rounded(RADIUS).cursor_pointer().tooltip(entry.path).when(entry.dir, (row) => row.child(svg5(icon(expanded ? "chevron-down" : "chevron-right")).size(INLINE_ICON).text_color(t.dim)).child(svg5(icon("folder")).size(INLINE_ICON).text_color(t.muted))).when(!entry.dir, (row) => row.child(fileBadge(t, entry.path, true))).child(div4().flex_1().min_w(0).truncate().child(fileName(entry.path))).child(metadata(t, entry.dir ? "" : fileSize(entry.size), modifiedDate(entry.modified)));
  }
  body(t, label, member, bundle, flipped, toggle) {
    if (!member)
      return noProject(t);
    const files = this.files;
    if (!files)
      return paneText(t, member.machine === undefined || bundle?.loadFailed ? "Project folder unavailable" : LOADING);
    const { where } = files;
    const project = { directory: where.directory, label: label ?? "Project" };
    const open = (path) => showPanelFile({ path: where.directory + "/" + path, on: where.on, project });
    const { rows, recent, message } = files;
    return v_flex2().id("library").flex_1().min_h(0).overflow_y_scroll().p(CARD_INSET_X).gap(12).text_size(BODY).text_color(t.foreground).child(h_flex3().flex_none().items_center().gap(8).child(div4().flex_1().font_semibold().child(recent.length > 0 ? "Recent files" : "")).child(iconButton(t, "library-refresh", "mods/vibest-agents/refresh-cw.svg", "Refresh library", (cx) => {
      this.files = undefined;
      cx.notify();
    }).tooltip("Refresh library"))).when(message !== "", (el) => el.child(paneText(t, message))).when(recent.length > 0, (el) => el.child(h_flex3().id("library-recent").w_full().flex_none().gap(12).overflow_x_scroll().pb(8).children(recent.map((e) => this.card(t, e, open))))).when(rows.length > 0, (el) => el.child(v_flex2().flex_1().min_h(HEAD_HEIGHT + LEAST_ROWS * ROW_HEIGHT2).child(h_flex3().h(HEAD_HEIGHT).flex_none().px(10).items_center().bg(t.hover).rounded(RADIUS).map((row) => panelDivider(t, row)).child(this.heading("name", "Name")).child(metadata(t, this.heading("size", "Size"), this.heading("modified", "Modified")))).child(this.list.view(t, {
      id: "library-files",
      label: "Project files",
      rows,
      height: ROW_HEIGHT2,
      draw: (entry) => this.row(t, entry, flipped.has(folderKey(entry.path))),
      activate: (entry, cx) => {
        if (entry.dir)
          toggle(folderKey(entry.path), cx);
        else
          open(entry.path);
      }
    }))));
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/project-reads.ts
var emptyBundle = (memberKey, member) => ({
  memberKey,
  directory: member.project.project.directory,
  environmentId: member.environmentId,
  loading: true,
  issues: [],
  loadFailed: false,
  info: null,
  notes: undefined,
  loadedAt: 0
});

class ProjectReads {
  host;
  bundles = new Map;
  inFlight = new Set;
  again = new Map;
  constructor(host) {
    this.host = host;
  }
  refresh(key, member, cx) {
    if (this.inFlight.has(key)) {
      this.again.set(key, member);
      return;
    }
    this.inFlight.add(key);
    this.bundles.set(key, { ...this.bundles.get(key) ?? emptyBundle(key, member), loading: true, loadFailed: false });
    cx.spawn(async (task) => {
      const next = await this.host.snapshot(member.project.project.projectId, member.environmentId, member.machine).then((snap) => loadedBundle(this.bundles.get(key), snap, Date.now()), () => failedBundle(this.bundles.get(key)));
      this.bundles.set(key, next);
      this.inFlight.delete(key);
      const newest = this.again.get(key);
      this.again.delete(key);
      if (newest !== undefined && this.host.mayRead(newest))
        this.refresh(key, newest, cx);
      task.notify();
    });
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/view.ts
import { v_flex as v_flex9 } from "gpui-base";
import { div as div10 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/agents-panel.ts
import { h_flex as h_flex5, v_flex as v_flex4 } from "gpui-base";
import { div as div6 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/away-line.ts
var offlineLine = (environments, computer) => computer.status === "needs_login" ? environmentNote(environments, computer) : `${computer.name} is disconnected.`;

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex4, v_flex as v_flex3 } from "gpui-base";
import { div as div5, svg as svg6 } from "gpui-kit";
var card = (t, id, name, open, hoveredText = t.foreground) => {
  const row = open === null ? v_flex3().id(id).role("group") : button(id, name).flex_col().items_stretch().cursor_pointer().hover((s) => s.bg(t.hover).text_color(hoveredText)).on_click(open);
  return raisedSurface(t, row.flex_none().px(CARD_INSET_X).py(CARD_INSET_Y));
};
var chevron = (shown) => svg6(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();
var sectionLabel = (text, color) => h_flex4().px(CARD_INSET_X).h(ROW_HEIGHT).gap(INLINE_GAP).items_center().text_size(META).child(div5().font_medium().text_color(color).child(text));
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(ROW_HEIGHT).px(CONTROL_INSET_X).items_center().justify_center().rounded(RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(META).text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.hover))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
import { exec as exec3, notify as notify3, openOverlay as openOverlay3, run as run3, setShared as setShared8, shared as shared10, spaces as spaces5, terminals as terminals2, window as window4 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/context-menu-items.ts
var CONTEXT_ROW_H = MENU_ROW_H;
var SEPARATOR_H = 9;
var MENU_PAD_Y = 12;
var contextMenuHeight = (items) => {
  let height = MENU_PAD_Y;
  for (const item of items) {
    height += item.kind === "separator" ? SEPARATOR_H : CONTEXT_ROW_H;
  }
  return Math.max(MENU_PAD_Y + CONTEXT_ROW_H, height);
};
var pinItem = ({ address, pinned }) => ({
  kind: "action",
  id: "ses-pin",
  label: pinned ? "Unpin" : "Pin",
  icon: pinned ? "pin-off" : "pin",
  action: { kind: "pin-terminal", terminal: address, pinned: !pinned }
});
var agentRowContextItems = (input) => {
  const { environmentId, sessionId, running, terminal } = input;
  const items = [];
  if (terminal !== null)
    items.push(pinItem(terminal));
  items.push({
    kind: "action",
    id: "ses-copy-id",
    label: "Copy session ID",
    icon: "files",
    action: { kind: "copy-text", text: sessionId }
  });
  items.push({ kind: "separator" });
  if (running) {
    items.push({
      kind: "action",
      id: "ses-handoff",
      label: "Hand off…",
      icon: "mods/vibest-start/arrow-up.svg",
      action: { kind: "handoff-session", session: { environmentId, sessionId } }
    });
    items.push({
      kind: "action",
      id: "ses-stop",
      label: "Stop session",
      icon: "square",
      action: { kind: "stop-session", session: { environmentId, sessionId } }
    });
    items.push({ kind: "separator" });
  }
  items.push({
    kind: "action",
    id: "ses-archive",
    label: "Archive",
    icon: "archive",
    action: { kind: "archive-session", session: { environmentId, sessionId } }
  });
  return items;
};

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared as setShared6, shared as shared7 } from "herdr";
var OPEN_MENU_KEY = SIGNAL.openMenu;
var openMenu = (spec) => {
  const menu = `${Date.now()}:${Math.random()}`;
  setShared6(OPEN_MENU_KEY, menu);
  openOverlay({ ...spec, props: { ...spec.props, menu } });
};

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import {
  checking as checking2,
  hc,
  notify as notify2,
  openOverlay as openOverlay2,
  panes as panes2,
  run as run2,
  setShared as setShared7,
  shared as shared9,
  spaces as spaces4
} from "herdr";

// apps/vibest-herdr-app-layout/src/shared/first-start-now.ts
import { machines, shared as shared8, spaces as spaces3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/harness-visual.ts
var harnessTitle = (title, harness) => harness ? `${harness.label} · ${title}` : title;
var STATIC_HARNESS_ICONS = new Map([
  ["agy", { icon: "icons/antigravity.svg", tint: false, label: "Antigravity" }],
  ["antigravity", { icon: "icons/antigravity.svg", tint: false, label: "Antigravity" }],
  ["claude", { icon: "icons/claude.svg", tint: false, label: "Claude Code" }],
  ["codex", { icon: "icons/codex.svg", tint: true, label: "Codex" }],
  ["grok", { icon: "icons/grok.svg", tint: true, label: "Grok" }],
  ["pi", { icon: "icons/pi.svg", tint: true, label: "Pi" }],
  ["opencode", { icon: "icons/opencode.svg", tint: true, label: "OpenCode" }],
  ["gemini", { icon: "icons/gemini.svg", tint: false, label: "Gemini" }],
  ["amp", { icon: "icons/amp.svg", tint: false, label: "Amp" }],
  ["goose", { icon: "icons/goose.svg", tint: true, label: "Goose" }],
  ["kimi", { icon: "icons/kimi.svg", tint: true, label: "Kimi" }]
]);
var harnessVisual = (harness, known) => {
  const key = harness.trim().toLowerCase();
  const matched = known.find((p) => p.key.toLowerCase() === key || p.name.toLowerCase() === key);
  if (matched?.icon) {
    return { icon: matched.icon, tint: matched.tint, label: matched.name || harness };
  }
  return STATIC_HARNESS_ICONS.get(key) ?? { icon: "icons/agent.svg", tint: true, label: harness };
};

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var RECENT_KEEP = 8;
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
var leaveFullPanel = () => {
  if (panelMode(liveLayout()) === "panel")
    setPanelMode("chat");
};
var peekSession = (s) => {
  if (s.address === null)
    return false;
  clearPanelFocus();
  run2("terminal.peek", { terminal: s.address });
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
var showAttention = (item) => {
  setShared7(SIGNAL.hubItem, JSON.stringify(item));
  showPanelTab("attention");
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
var startWithTask = (group, task, environmentId) => {
  leaveFullPanel();
  newTop(group, true, environmentId, task);
};

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
var CONTEXT_ACTION_KEY = SIGNAL.contextAction;
var FILES_ACTION_KEY = SIGNAL.filesAction;
var STOP_PENDING_KEY = SIGNAL.stopPending;
var ARCHIVE_PENDING_KEY = SIGNAL.archivePending;
var MENU_WIDTH = 210;
var openContextMenu = (items, subject) => {
  if (items.length === 0)
    return;
  openMenu({
    mod: "vibest-context-menu",
    kind: "popup",
    width: MENU_WIDTH,
    height: contextMenuHeight(items),
    at: "pointer",
    props: { items, subject }
  });
};
var sessionTerminal = (sessionId) => {
  const found = terminals2().find((t) => t.labels?.["vibest.session"] === sessionId);
  return found ? { address: found.address, pinned: isPinned(found) } : null;
};
var openAgentRowMenu = (session) => {
  const { environmentId, sessionId, title } = session.session;
  const terminal = sessionTerminal(sessionId);
  const running = runningInHc(session) && !session.away;
  openContextMenu(agentRowContextItems({ environmentId, sessionId, running, terminal }), title || sessionId);
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/agents-panel.ts
var statusText = (t, status) => readable("status", statusLabel(status)).flex_none().text_size(META).text_color(t[STATUS_TONE[status]]);
var AGENT_TILE = 20;
var TAG_ICON = 12;
var DEPTH_INSET = 16;
var LETTER_WIDTH = META * 0.6;
var ISSUE_PREFIX_WIDTH = LETTER_WIDTH;
var written = (words) => words.length * LETTER_WIDTH;
var tagWidth = (words) => written(words) + TAG_INSET_X * 2;
var agentIcon = (harness) => toolTile(harnessVisual(harness, []).icon, AGENT_TILE);
var cardAttribute = (t, text) => div6().flex_initial().min_w(0).truncate().text_size(META).text_color(t.dim).child(text);
var issueTag = (t, issue, agent) => button(`agent-issue-${issue.issueId}`, `Open I-${issue.number} for`, agent).flex_none().h(TAG_HEIGHT).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded(RADIUS_SMALL).bg(t.hover).text_size(META).cursor_pointer().hover((el) => el.bg(hoverFill(t))).on_click((_e, cx) => {
  cx.stop_propagation();
  showPanelIssue(issue.issueId);
}).child(statusIcon(t, issue.status, TAG_ICON)).child(`I-${issue.number}`);
var agentCard = (t, item, now, group, ui) => {
  const s = item.session;
  const placed = item.issues.length > 0 || s.branch !== "" || item.folded || !s.local;
  const why = failureLine(s);
  const branch = firstBranch(s.branch);
  const under = item.under === 1 ? "1 agent" : item.under + " agents";
  const waiting = item.waiting === 1 ? "1 needs you" : item.waiting + " need you";
  const id = `agent-${sessionKey(s.session)}`;
  const place = group?.members.find((m) => m.environmentId === s.session.environmentId)?.label;
  const name = sessionName(s.session, place);
  const machine = place ?? s.session.environmentId;
  const beside = [
    item.folded ? written(under) : 0,
    item.folded && item.waiting > 0 ? written(waiting) : 0,
    s.local ? 0 : tagWidth(machine)
  ].reduce((sum, width) => sum + (width > 0 ? width + INLINE_GAP : 0), 0);
  const inside = ui.width - 2 * (PANEL_INSET + CARD_BORDER + CARD_INSET_X) - item.depth * DEPTH_INSET;
  const line = agentLine(ui.width === 0 ? Infinity : inside - beside, INLINE_GAP, item.issues.map((issue) => tagWidth(String(issue.number)) + ISSUE_PREFIX_WIDTH + TAG_ICON + INLINE_GAP_TIGHT), written(`+${item.issues.length}`), written(branch));
  const more = item.issues.length - line.issues;
  return card(t, id, `Open agent ${name}`, s.address ? () => peekSession(s) : null, isLight(t) ? t.foreground : t.muted).on_mouse_down("right", (_e, cx) => {
    cx.stop_propagation();
    openAgentRowMenu(s);
  }).ml(item.depth * DEPTH_INSET).text_color(t.muted).when(s.away === true, (el) => el.opacity(0.6)).gap(CARD_PART_GAP).child(h_flex5().gap(INLINE_GAP).items_center().when(item.under > 0, (el) => el.child(iconButton(t, id + "-fold", item.folded ? "chevron-right" : "chevron-down", item.folded ? "Show the agents under it" : "Hide the agents under it", (cx) => ui.toggleGroup(sessionKey(s.session), cx)))).child(agentIcon(s.session.harness)).child((s.address ? oneLine(s.session.title) : readableLine("agent-title", s.session.title, name)).flex_initial().min_w(0).text_size(BODY).font_medium().text_color(isBusy(shownStatus(s)) ? t.foreground : t.muted)).when(item.pinned, (el) => el.child(cardAttribute(t, "Pinned").flex_none())).when(item.role !== null, (el) => el.child(cardAttribute(t, item.role ?? "").flex_none())).child(div6().flex_1()).when(!s.away, (el) => el.child(statusText(t, shownStatus(s)))).child(div6().flex_none().text_size(META).text_color(t.dim).child(relativeTime(s.session.activeAt, now)))).when(why !== null, (el) => el.child(cardAttribute(t, why))).when(placed, (el) => el.child(h_flex5().gap(INLINE_GAP).items_center().when(item.folded, (row) => row.child(cardAttribute(t, under).flex_none())).when(item.folded && item.waiting > 0, (row) => row.child(div6().flex_none().text_size(META).text_color(t.blocked).child(waiting))).children(item.issues.slice(0, line.issues).map((issue) => issueTag(t, issue, name))).when(more > 0, (row) => row.child(cardAttribute(t, `+${more}`).flex_none())).when(line.branch, (row) => row.child(cardAttribute(t, branch))).when(!s.local, (row) => row.child(div6().flex_initial().min_w(0).truncate().when(line.branch, (el) => el.flex_none()).px(TAG_INSET_X).rounded(RADIUS_SMALL).bg(t.hover).text_size(META).child(machine)))));
};
var agentsBody = (t, shown, state, now, ui) => {
  const group = shown?.group;
  const cards = ui.agents;
  const offline = projectOfflineEnvironments(group, state.environments);
  return v_flex4().id("agents-list").role("list").flex_1().min_h(0).p(PANEL_INSET).gap(CARD_STACK_GAP).on_size_change((size, cx) => ui.resize(size.width, cx)).overflow_y_scrollbar().when(cards.length === 0, (el) => el.child(readable("agents-empty", group ? "Ask your agent to start others. They appear here." : "No vibest projects yet.").text_size(BODY).text_color(t.muted))).children(cards.map((item) => agentCard(t, item, now, group, ui))).children(offline.map((m) => div6().id(`offline-${m.environmentId}`).px(CARD_INSET_X).text_size(META).text_color(t.dim).truncate().child(offlineLine(state.environments, m))));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issues-panel.ts
import { h_flex as h_flex6, Input as Input2, v_flex as v_flex6 } from "gpui-base";
import { div as div8, svg as svg8 } from "gpui-kit";
import { openOverlay as openOverlay4 } from "herdr";

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-chips.ts
var startsOnPress = ({ issue, target }, away) => !target && !issue.sessions.length && !away && !isClosedIssue(issue.status);
var namedChips = ({ issue, chips }) => withControlNames(chips, (chip) => controlName(chip.name, `for I-${issue.number}`)).map((chip) => chip.note ? { ...chip, controlName: `${chip.controlName}. ${chip.note}` } : chip);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-menu.ts
import { Checkbox, Input, Popover, v_flex as v_flex5 } from "gpui-base";
import { div as div7, svg as svg7 } from "gpui-kit";
var menu = (t) => v_flex5().w(208).p(PANEL_INSET).rounded(RADIUS).border_1().border_color(t.border).shadow_md().bg(t.popover).text_color(t.foreground).text_size(BODY).on_mouse_down("left", (_, cx) => cx.stop_propagation());
var item = (t, row) => row.h(32).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().hover((el) => el.bg(t.hover));
var statusMenu = (t, state, issue) => {
  const input = issue ? state.statusSearch : state.filterSearch;
  const query = input.value().toLowerCase().trim();
  return menu(t).id("issue-status-menu").role("menu").child(Input.new(input).accessibility_label(issue ? controlName("Search statuses for", `I-${issue.number}`) : "Filter statuses").h(HEADING_HEIGHT).text_size(META).text_color(t.foreground)).children(ISSUE_ORDER.filter((s) => issueLabel(s).toLowerCase().includes(query)).map((status) => {
    const selected = issue ? issue.status === status : state.statuses.has(status);
    const choice = Checkbox.new("issue-choice-" + status).h_flex().role(issue ? "menu_item_radio" : "menu_item_check_box").checked(selected).accessibility_label(controlName(issue ? `Set I-${issue.number} to` : "Filter by", issueLabel(status)));
    return item(t, choice).on_change((_, cx) => {
      cx.stop_propagation();
      if (issue) {
        if (!selected)
          state.save(issue, { status });
        state.setMenu("", cx);
      } else {
        if (!state.statuses.delete(status))
          state.statuses.add(status);
        state.match = 0;
        state.reveal = true;
        cx.notify();
      }
    }).child(statusIcon(t, status)).child(div7().flex_1().child(issueLabel(status))).child(div7().size(INLINE_ICON).rounded(3).when(!issue, (el) => el.border_1().border_color(t.border)).when(selected, (el) => el.child(svg7(icon("check")).size_full().text_color(t.foreground))));
  }));
};
var trigger = (t, id, name, tip = name) => button(id, name).size(HIT_BOX).flex_none().items_center().justify_center().cursor_pointer().rounded(RADIUS).tooltip(tip).hover((el) => el.bg(hoverOnGround(t)));
var popover = (id, state, trigger, content) => Popover.new(id).open(state.menu === id).on_open_change((open, cx) => {
  if (open || state.menu === id)
    state.setMenu(open ? id : "", cx);
}).trigger(trigger).when(state.menu === id, (el) => el.content(content()));
var clickPopover = (id, state, trigger, content) => {
  const toggle = trigger.on_mouse_down("left", (_, cx) => cx.stop_propagation()).on_click((_, cx) => {
    cx.stop_propagation();
    state.setMenu(state.menu === id ? "" : id, cx);
  });
  return popover(id, state, toggle, content);
};
var statusFilter = (t, state) => clickPopover("filter-status", state, trigger(t, "issues-filter", "Filter by status").when(state.statuses.size > 0, (el) => el.bg(t.border)).child(svg7("mods/vibest-agents/filter.svg").size(CHROME_ICON).text_color(state.statuses.size ? t.accent : t.muted)), () => statusMenu(t, state)).anchor("top_right");
var changeId = (issue) => "change-status-" + issue.issueId;
var issueStatus = (t, state, issue) => clickPopover(changeId(issue), state, trigger(t, "issue-status-" + issue.issueId, controlName("Change status for", `I-${issue.number}`), "Change status: " + issueLabel(issue.status)).child(statusIcon(t, issue.status)), () => statusMenu(t, state, issue));
var startAgent = ({ projectId, environmentId }, { issueId, number, title }) => {
  const { chosen } = panelProject();
  if (chosen)
    startWithTask(chosen.group, { ...issueTask(number, title), issue: { issueId, projectId, environmentId } }, environmentId);
};
var issueMenu = (t, state, issue, row) => popover("actions-" + issue.issueId, state, row, () => menu(t).id("issue-actions").role("menu").child(item(t, button("issue-actions-status", "Status for", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.setMenu(changeId(issue), cx);
}).child(statusIcon(t, issue.status)).child(div7().flex_1().child("Status")).child(svg7(icon("chevron-right")).size(INLINE_ICON))).child(item(t, button("issue-actions-rename", "Rename", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.startRename(issue, cx);
}).child(svg7(icon("square-pen")).size(INLINE_ICON)).child("Rename")).child(item(t, button("issue-actions-start", "Start an agent on", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.setMenu("", cx);
  startAgent(state, issue);
}).child(svg7(icon("terminal")).size(INLINE_ICON)).child("Start an agent"))).mouse_button("right");

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issues-panel.ts
var highlighted = (t, text, active) => {
  if (!text.matches.length)
    return div8().min_w(0).truncate().child(text.value);
  const parts = [];
  let from = 0;
  for (const { start, end, index } of text.matches) {
    if (start > from)
      parts.push(div8().min_w(0).truncate().child(text.value.slice(from, start)));
    parts.push(div8().flex_none().bg(t.selection).when(index === active, (el) => el.bg(t.accent).text_color(t.accent_foreground)).child(text.value.slice(start, end)));
    from = end;
  }
  return h_flex6().min_w(0).overflow_hidden().children(parts).child(div8().min_w(0).truncate().child(text.value.slice(from)));
};
var open = (target, ui, cx) => {
  switch (target.type) {
    case "file":
      return ui.openArtifact(target.rel);
    case "pr":
      if (ui.issues.pullMachine !== undefined)
        return showPanelPull(target.url, ui.issues.pullMachine);
      return cx.open_url(target.url);
    case "url":
      return cx.open_url(target.url);
    case "session":
      if (target.session)
        peekSession(target.session);
  }
};
var chip = (t, id, { label, target, note, controlName: name }, ui) => {
  const enabled = note !== undefined || target.type !== "session" || target.session?.address != null;
  const mark = target.type === "session" ? div8().size(6).rounded_full().flex_none().bg(target.session ? t[STATUS_TONE[shownStatus(target.session)]] : t.dim) : svg8(target.type === "pr" ? "mods/vibest-agents/pull-request.svg" : icon("file-text")).size(INLINE_ICON).flex_none();
  const link = button(id, name).disabled(!enabled).h(HIT_BOX).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().min_w(0).max_w_full().rounded_full().border_1().border_color(t.border).text_size(META).text_color(t.muted).tooltip(note ? label.value + " · " + note : label.value).when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(hoverOnGround(t)).text_color(t.foreground))).child(mark).child(highlighted(t, label, ui.issues.match));
  return link.on_click((_, cx) => {
    cx.stop_propagation();
    open(target, ui, cx);
  });
};
var issueCard = (t, row, ui) => {
  const { issue, title, subtitle, chips, target } = row;
  const state = ui.issues;
  const board = ui.issueFilter.view === "board";
  const closed = isClosedIssue(issue.status);
  const editing = state.editing?.issueId === issue.issueId;
  const pointed = board ? hoverOnGround(t) : t.hover;
  const issueName = `I-${issue.number}`;
  const name = controlName(issueName, issue.title);
  const start = startsOnPress(row, state.away) ? () => startAgent(state, issue) : undefined;
  const press = editing ? undefined : target ? (cx) => open(target, ui, cx) : start;
  const label = v_flex6().flex_1().min_w(0).justify_center().text_size(BODY).when(closed, (el) => el.text_color(t.muted)).child((press ? div8() : button("title", name).role("label").tab_stop(false)).when(closed, (el) => el.line_through()).child(highlighted(t, title, state.match))).when(!!subtitle, (el) => el.child(readableLine("subtitle", subtitle).text_size(META).text_color(t.muted)));
  const links = h_flex6().min_w(0).flex_wrap().gap(INLINE_GAP_TIGHT).when(!board, (el) => el.max_w_3_5().justify_end()).children(namedChips(row).map((link, i) => chip(t, "issue-chip-" + issue.issueId + "-" + i, link, ui)));
  const body = h_flex6().items_center().gap(INLINE_GAP_TIGHT).child(issueStatus(t, state, issue)).child(editing ? div8().flex_1().min_w(0).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(Input2.new(state.rename).accessibility_label(controlName("Rename", issueName)).h(HEADING_HEIGHT).text_size(BODY).text_color(t.foreground)) : label).when(!editing && !board && chips.length > 0, (el) => el.child(links));
  const id = "issue-" + issue.issueId;
  const rowControl = press ? button(id, name).flex_col().items_stretch().cursor_pointer().on_click((_, cx) => press(cx)) : v_flex6().id(id).role("group");
  const card = rowControl.w_full().min_w(0).flex_none().justify_center().min_h(subtitle ? 58 : 42).gap(INLINE_GAP_TIGHT).px(CONTROL_INSET_X).py(CARD_INSET_Y).rounded(RADIUS).text_color(t.foreground).when(board, (el) => el.bg(t.background).border_1().border_color(t.border)).when(state.marked === issue.issueId, (el) => el.bg(pointed)).hover((el) => el.bg(pointed)).tooltip("I-" + issue.number + " · " + issue.title + " · " + relativeTime(issue.updatedAt, ui.now)).child(body).when(board && !editing && chips.length > 0, (el) => el.child(links));
  return issueMenu(t, state, issue, card);
};
var heading = (t, g, ui) => {
  const board = ui.issueFilter.view === "board";
  return button("issues-" + g.key, "Toggle", issueLabel(g.status)).flex_none().h(CARD_ROW_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).when(!board || g.folded, (el) => el.bg(t.hover)).text_size(SECTION).hover((s) => s.bg(hoverFill(t))).cursor_pointer().on_click((_, cx) => ui.toggleGroup(g.key, cx)).when(!board, (el) => el.child(chevron(!g.folded).text_color(t.dim))).child(statusIcon(t, g.status)).child(div8().font_semibold().text_color(t.foreground).child(issueLabel(g.status))).child(readable("count", String(g.count)).text_size(META).text_color(t.dim)).when(board && !g.folded, (el) => el.child(div8().flex_1()).child(svg8("mods/vibest-agents/eye.svg").size(CHROME_ICON).text_color(t.muted)));
};
var list = (t, groups, ui, active) => {
  const children = [];
  for (const g of groups) {
    children.push(heading(t, g, ui));
    if (g.folded)
      continue;
    for (const row of g.rows) {
      if (active === row.issue.issueId)
        ui.issues.scroll.scroll_to_item(children.length);
      children.push(issueCard(t, row, ui));
    }
  }
  return v_flex6().id("issues-list").role("list").flex_1().min_h(0).gap(2).overflow_y_scrollbar().track_scroll(ui.issues.scroll).children(children);
};
var board = (t, groups, ui, active) => {
  const folded = groups.filter((g) => g.folded);
  const visible = groups.filter((g) => !g.folded);
  return h_flex6().id("issues-board").role("group").flex_1().min_h(0).min_w(0).overflow_scrollbar().track_scroll(ui.issues.scroll).gap(SECTION_GAP).items_start().children(visible.map((g, index) => {
    const scroll = ui.issues.columns.get(g.status);
    const at = g.rows.findIndex((r) => r.issue.issueId === active);
    if (at >= 0) {
      ui.issues.scroll.scroll_to_item(index);
      scroll.scroll_to_item(at);
    }
    return v_flex6().w(COLUMN_WIDTH + 48).flex_none().max_h_full().p(CARD_STACK_GAP).rounded(RADIUS).bg(t.hover).child(heading(t, g, ui)).child(v_flex6().id("issues-cards-" + g.status).min_h(0).gap(CARD_STACK_GAP).overflow_y_scrollbar().track_scroll(scroll).children(g.rows.map((r) => issueCard(t, r, ui))));
  })).when(folded.length > 0, (el) => el.child(v_flex6().w(COLUMN_WIDTH).flex_none().gap(CARD_STACK_GAP).children(folded.map((g) => heading(t, g, ui)))));
};
var newIssue = ({ issues: { projectId, environmentId } }) => {
  openOverlay4({
    mod: "vibest-new-issue",
    kind: "dialog",
    width: 360,
    height: 104,
    props: { projectId, environmentId }
  });
};
var toolbar = (t, ui) => {
  const state = ui.issues;
  return h_flex6().flex_none().h(CARD_ROW_HEIGHT).gap(INLINE_GAP_TIGHT).items_center().child(h_flex6().flex_1().max_w(320).min_w(0).h(HEADING_HEIGHT).px(PANEL_INSET).items_center().gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).text_size(META).text_color(t.muted).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(button("issues-search", "Search issues").size(INLINE_ICON).flex_none().on_click(() => state.search.focus()).child(svg8(icon("search")).size(INLINE_ICON))).child(Input2.new(state.search).accessibility_label("Search issues").flex_1().min_w(0).h_full().text_size(BODY).text_color(t.foreground)).when(state.search.value() !== "", (el) => el.child(readable("match-count", state.count ? state.match + 1 + " of " + state.count : "0 of 0").flex_none()).child(iconButton(t, "issues-clear", "x", "Clear issue search", (cx) => {
    state.search.set_value("");
    state.search.focus();
    cx.notify();
  })))).child(div8().flex_grow(1)).child(statusFilter(t, state)).child(iconButton(t, "issues-view", ui.issueFilter.view === "board" ? "mods/vibest-agents/view-list.svg" : "mods/vibest-agents/view-board.svg", ui.issueFilter.view === "board" ? "Show issue list" : "Show issue board", (cx) => ui.toggleIssuesView(cx))).child(iconButton(t, "issues-new", "plus", "New issue", () => newIssue(ui)));
};
var issuesBody = (t, group, member, bundle, ui) => {
  if (!group || !member)
    return noProject(t);
  const state = ui.issues;
  const issues = bundle?.issues ?? [];
  const { groups, hits } = issueResults(issues, state.details, ui.issueFilter);
  state.count = hits.length;
  if (state.match >= state.count)
    state.match = 0;
  const active = state.reveal ? state.marked ?? hits[state.match]?.issueId : undefined;
  state.reveal = false;
  const body = v_flex6().flex_1().min_h(0).p(PANEL_INSET).gap(CARD_STACK_GAP).text_size(BODY).text_color(t.muted).when(!!bundle?.loadFailed, (el) => el.child(readable("load-error", ISSUES_NOT_LOADED).text_size(META)));
  if (!issues.length) {
    if (bundle?.loadFailed)
      return body;
    if (!bundle?.loadedAt)
      return body.child(readable("loading", "Loading issues…"));
    return body.items_center().justify_center().child(readable("empty", "Nothing to track yet").font_semibold().text_color(t.foreground)).child(readable("empty-help", "Ask your agent to create an issue and track its progress here.").px(CARD_INSET_X).text_center()).child(actionPill(t, "issues-new", "New issue", "New issue", true, false, () => newIssue(ui)));
  }
  body.child(toolbar(t, ui));
  if (!groups.some((g) => g.count))
    return body.child(readable("no-hits", "No matching issues"));
  return body.child(ui.issueFilter.view === "board" ? board(t, groups, ui, active) : list(t, groups, ui, active));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/notes-panel.ts
import { v_flex as v_flex7 } from "gpui-base";
var LOAD_FAILED = "Couldn't load notes";
var notesBody = (t, member, bundle) => {
  if (!member)
    return noProject(t);
  if (bundle?.notes) {
    return v_flex7().flex_1().min_h(0).when(bundle.loadFailed, (el) => el.child(readable("notes-failed", LOAD_FAILED).px(PANEL_INSET).pt(PANEL_INSET).text_size(META).text_color(t.dim))).child(button("notes", bundle.notes).role("label").tab_stop(false).size_full().child(markdownView(`notes-${bundle.memberKey}`, bundle.notes, t.foreground, BODY)));
  }
  if (bundle?.loadFailed)
    return paneText(t, LOAD_FAILED);
  if (!bundle || bundle.loadedAt === 0)
    return paneText(t, LOADING);
  if (bundle.notes === undefined)
    return paneText(t, member.machine === undefined ? LOAD_FAILED : LOADING);
  return paneText(t, "No notes yet.");
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/overview-panel.ts
import { h_flex as h_flex7, v_flex as v_flex8 } from "gpui-base";
import { div as div9, svg as svg9 } from "gpui-kit";
var focusCard = (t, item, environmentId, disconnected) => {
  const agent = item.session;
  const title = item.kind === "session" && agent && failureLine(agent) === null ? harnessTitle(agent.session.title, harnessVisual(agent.session.harness, [])) : item.title;
  const target = item.kind === "issue" ? "issues" : focusCardTarget(item);
  const unanswerable = disconnected && item.kind === "attention";
  const detail = [unanswerable ? "disconnected" : "", item.detail].filter((part) => part !== "").join(" · ");
  const open = item.kind === "attention" ? () => showAttention({ environmentId, attentionId: item.id }) : target === null ? null : () => {
    if (target === "issues")
      showPanelIssue(item.id);
    else
      peekSession(target);
  };
  const name = item.session && item.kind !== "issue" ? controlName(item.kind === "attention" ? item.title + " for" : "Open session", sessionName(item.session.session)) : item.title;
  return card(t, `focus-${item.id}`, name, open).gap(CARD_PART_GAP).child((open === null || item.kind === "session" ? readable("title", title) : div9().child(title)).text_size(BODY).text_color(unanswerable ? t.dim : t.foreground)).when(detail !== "", (el) => el.child(div9().truncate().text_size(META).text_color(t.dim).child(detail)));
};
var focusSection = (t, title, color, items, environmentId, disconnected) => v_flex8().flex_none().gap(CARD_STACK_GAP).child(sectionLabel(title, color)).children(items.map((item) => focusCard(t, item, environmentId, disconnected)));
var jump = (t, tab, label) => button(`overview-${tab}`, "Show", label).h(ROW_HEIGHT).items_center().text_size(META).text_color(t.dim).hover((el) => el.text_color(t.foreground)).cursor_pointer().on_click(() => showPanelTab(tab)).child(label);
var elsewhere = (t, working, openIssues) => h_flex7().flex_none().px(CARD_INSET_X).gap(INLINE_GAP).items_center().when(working > 0, (el) => el.child(jump(t, "agents", `${working} working`))).when(working > 0 && openIssues > 0, (el) => el.child(div9().text_size(META).text_color(t.dim).child("·"))).when(openIssues > 0, (el) => el.child(jump(t, "issues", openIssues === 1 ? "1 open issue" : `${openIssues} open issues`)));
var DETAIL_ROW = 28;
var detailRow = (t, id, iconName, value, detail, open) => {
  const row = open === null ? h_flex7().id(`context-${id}`) : button(`context-${id}`, "Show", value).cursor_pointer().hover((el) => el.bg(t.hover)).on_click(open);
  return row.flex_none().h(DETAIL_ROW).px(CARD_INSET_X - CARD_PART_GAP).rounded(RADIUS_SMALL).gap(INLINE_GAP).items_center().child(svg9(icon(iconName)).size(INLINE_ICON).flex_none().text_color(t.dim)).child(readableLine(`context-${id}-value`, value).flex_1().text_size(BODY).text_color(t.foreground)).child(detail);
};
var dimText = (t, text) => div9().flex_none().text_size(META).text_color(t.muted).child(text);
var lineCounts2 = (t, add, del) => h_flex7().flex_none().gap(INLINE_GAP_TIGHT).text_size(META).when(add > 0, (el) => el.child(div9().text_color(t.ansi2).child(`+${add}`))).when(del > 0, (el) => el.child(div9().text_color(t.ansi1).child(`−${del}`)));
var contextSection = (t, member, work, state) => {
  const root = member.project.project.directory;
  const directory = work.where?.directory ?? root;
  const c = work.context;
  const environment = state.environments.find((each) => each.environmentId === member.environmentId);
  const comingBack = environment?.here === undefined || hcMachine(environment) !== undefined;
  const unavailable = isDisconnected(state, member.environmentId) || member.machine === undefined && !comingBack;
  const pending = unavailable ? "Folder unavailable" : work.failed ? "Not a git checkout" : "Loading…";
  return raisedSurface(t, v_flex8().flex_none().p(CARD_PART_GAP)).child(detailRow(t, "machine", member.machine === null ? "monitor" : "server", member.label ?? "This computer", dimText(t, ""), null)).child(detailRow(t, "folder", "folder", shortFolder(directory, root), dimText(t, directory === root ? "" : "worktree"), null)).when(hasRepositories(member), (el) => el.child(detailRow(t, "branch", "git-branch", c ? branchLabel(c) : pending, dimText(t, c ? syncLabel(c) : ""), null))).when(c !== null, (el) => el.child(detailRow(t, "changes", "git-compare", changesLabel(c), lineCounts2(t, c.add, c.del), () => showPanelTab("changes"))));
};
var overviewBody = (t, shown, member, bundle, state, attention, work) => {
  const unknown = overviewUnknown(member, bundle);
  if (unknown !== "")
    return paneText(t, unknown);
  const disconnected = member !== null && isDisconnected(state, member.environmentId);
  const group = shown?.group;
  const issues = bundle?.issues ?? [];
  const cards = agentCards(projectRows(group), issues);
  const focus = focusOf(cards, issues, attention);
  const working = group ? workingAmong(focus, groupAgents(group, shown.top)) : 0;
  return v_flex8().id("overview").flex_1().min_h(0).p(PANEL_INSET).gap(SECTION_GAP).overflow_y_scrollbar().when(member !== null, (el) => el.child(contextSection(t, member, work, state))).when(!!bundle?.loadFailed, (el) => el.child(readable("load-error", ISSUES_NOT_LOADED).text_size(META).text_color(t.muted))).when(waitsForYou(focus.status), (el) => el.child(readable("attention", focus.headline).text_size(BODY).font_medium().text_color(t.foreground))).when(focus.needsYou.length > 0, (el) => el.child(focusSection(t, "Waiting for you", t.blocked, focus.needsYou, member.environmentId, disconnected))).when(focus.toReview.length > 0, (el) => el.child(focusSection(t, "Ready to review", t.done, focus.toReview, member.environmentId, disconnected))).child(elsewhere(t, working, openIssueCount(issues)));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/view.ts
var inspectorBody = (t, shown, member, bundle, state, now, ui) => {
  switch (ui.tab) {
    case "overview":
      return overviewBody(t, shown, member, bundle, state, ui.attention, ui.work);
    case "agents":
      return agentsBody(t, shown, state, now, ui);
    case "issues":
      return issuesBody(t, shown?.group, member, bundle, ui);
    case "library":
      return ui.library.body(t, shown ? fullName(shown.group) : undefined, member, bundle, ui.flipped, ui.toggleGroup);
    case "notes":
      return notesBody(t, member, bundle);
  }
};
var panelNote = (t, note) => div10().h(ROW_HEIGHT).px(PANEL_INSET).flex_none().truncate().text_size(META).text_color(t.dim).child(note);
var inspectorView = (t, shown, member, bundle, state, now, ui) => {
  return v_flex9().id("agents").size_full().min_h(0).bg(t.background).overflow_hidden().track_focus(ui.handle).on_mouse_down("left", (_e, cx) => ui.focusPanel(cx)).on_key_down((e, cx) => ui.onKeyDown(e, cx)).child(inspectorBody(t, shown, member, bundle, state, now, ui)).when(ui.tab === "agents" && state.note !== "", (el) => el.child(panelNote(t, state.note)));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/index.ts
var CLOCK_MS = 30000;
var WORK_MS = 1e4;

class Agents extends View {
  now;
  feed;
  cx;
  tab;
  library;
  work;
  issues;
  handle;
  reads;
  activeMember;
  seenChange;
  seenMachine;
  seenShown;
  width;
  init(_props, cx) {
    this.now = Date.now();
    this.feed = new SharedVibestState;
    this.cx = cx;
    this.handle = cx.focus_handle();
    this.tab = "overview";
    this.library = new Library(cx.focus_handle());
    this.work = new WorkContextState(readWorkContext);
    this.issues = new IssueState(cx);
    this.reads = new ProjectReads({
      snapshot: projectSnapshot,
      mayRead: (member) => mayRead(this.feed.state, this.feed.harnesses, member)
    });
    this.activeMember = null;
    this.seenChange = 0;
    this.seenMachine = undefined;
    this.seenShown = 0;
    this.width = 0;
    if (checking3())
      return;
    cx.spawn(async () => {
      for (;; ) {
        if (await nextCommand() === "focus") {
          this.handle.focus();
          setPanelFocus("agents", true);
        }
      }
    });
    cx.timer.every(WORK_MS, (ticked) => {
      if (this.tab === "overview" && panelShows("agents"))
        ticked.notify();
    });
    cx.timer.every(CLOCK_MS, (ticked) => {
      this.now = Date.now();
      ticked.notify();
    });
  }
  close() {
    setPanelFocus("agents", false);
    this.issues.close();
    this.library.list.close();
    this.handle.release();
  }
  onKeyDown(e, cx) {
    if (e.key === "escape" && this.issues.editing) {
      this.issues.editing = null;
      this.handle.focus();
      cx.stop_propagation();
      cx.notify();
      return;
    }
    if (e.keystroke !== "cmd-w")
      return;
    cx.stop_propagation();
    if (closeActivePanelTab()) {
      markPanelClosedNow();
      this.handle.focus();
      cx.notify();
    }
  }
  render() {
    const state = this.feed.state;
    const { chosen, member, key: nextKey, groups, sessions } = panelProject(state);
    const panel = readPanel(nextKey);
    const tab = panel.active;
    const previousKey = this.activeMember ? memberKeyOf(this.activeMember) : null;
    const inspector = isInspectorTab(tab) ? tab : this.tab;
    const shownAt = panelShownAt();
    const opened = this.tab !== inspector || shownAt !== this.seenShown;
    this.tab = inspector;
    this.seenShown = shownAt;
    this.activeMember = member;
    const canRead = !checking3() && member !== null && mayRead(state, this.feed.harnesses, member);
    if (canRead) {
      const existing = this.reads.bundles.get(nextKey);
      const changed = member.project.changedAt !== this.seenChange || member.machine !== this.seenMachine;
      if (!existing || opened || nextKey !== previousKey || changed)
        this.reads.refresh(nextKey, member, this.cx);
      this.seenChange = member.project.changedAt;
      this.seenMachine = member.machine;
    }
    const projectId = member?.project.project.projectId;
    const bundle = withFeedIssues(this.reads.bundles.get(nextKey) ?? null, projectId, this.feed.issues);
    if (bundle !== null)
      this.reads.bundles.set(nextKey, bundle);
    const showing = this.tab === "issues" && panelShows("agents");
    const folds = !checking3() && showing && bundle ? this.issues.follow(bundle, panel) : panel.flipped;
    if (!showing)
      this.issues.marked = null;
    const query = this.tab === "issues" ? this.issues.search.value().trim() : "";
    const flipped = query ? this.issues.searchFolds : new Set(folds);
    const issueFilter = { query, flipped, view: panel.issuesView, statuses: this.issues.statuses };
    const agents = this.tab === "agents" ? agentRows(chosen?.top ?? null, steadyAgents(projectRows(chosen?.group), bundle?.issues ?? []), pinnedTerminals(terminals3()), flipped) : [];
    if (!checking3()) {
      const focused = this.handle.is_focused() || this.library.list.focused || this.issues.inputFocused;
      if (showing && bundle && member) {
        this.issues.sync(member, bundle, state, canRead, issueFilter, focused);
      }
      setPanelFocus("agents", focused);
      const issues = bundle ? openIssueCount(bundle.issues) : 0;
      if (panel.badges.issues !== issues)
        updatePanel({ badges: { ...panel.badges, issues } }, nextKey);
    }
    if (this.tab === "overview" && panelShows("agents")) {
      const focus = focusedVibestSession(groups, sessions, panes3());
      const session = focus !== null && focus.group.key === chosen?.group.key ? focus.session : chosen?.top ?? null;
      const directory = session !== null && session.session.environmentId === member?.environmentId ? session.session.directory : member?.project.project.directory;
      this.work.follow(member && member.machine !== undefined && directory ? { directory, on: member.machine, git: hasRepositories(member) } : null, this.cx);
    }
    this.library.follow(tab === "library" ? bundle?.info?.directory : undefined, member?.machine, flipped, this.cx);
    const ui = {
      tab: this.tab,
      agents,
      now: this.now,
      flipped,
      library: this.library,
      work: this.work,
      attention: viewState.attention.get().filter((item) => item.projectId === projectId && item.environmentId === member?.environmentId),
      issueFilter,
      issues: this.issues,
      toggleIssuesView: (cx) => {
        updatePanel({ issuesView: panel.issuesView === "board" ? "list" : "board" });
        cx.notify();
      },
      handle: this.handle,
      focusPanel: (cx) => {
        this.handle.focus();
        setPanelFocus("agents", true);
        cx.notify();
      },
      onKeyDown: (e, cx) => this.onKeyDown(e, cx),
      width: this.width,
      resize: (width, cx) => {
        const room = width / Number(settings2().zoom ?? 1);
        if (room === this.width)
          return;
        this.width = room;
        cx.notify();
      },
      toggleGroup: (status, cx) => {
        if (!flipped.delete(status))
          flipped.add(status);
        if (!query)
          updatePanel({ flipped: [...flipped] });
        cx.notify();
      },
      openArtifact: (rel) => {
        const folder = bundle?.info;
        if (folder && chosen && member && member.machine !== undefined)
          showPanelFile({ ...artifactFile(folder, rel, member.machine, fullName(chosen.group)), shownAt: Date.now() }, true);
      }
    };
    return inspectorView(themeColors(), chosen, member, bundle, state, this.now, ui);
  }
}
export {
  Agents as default
};
