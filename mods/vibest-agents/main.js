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
var LAYOUT_TOO_OLD = "This layout is too old";
var VIBEST_TOO_OLD = "Vibest is too old";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, LAYOUT_TOO_OLD, VIBEST_TOO_OLD, REFUSED]);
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

// packages/state/src/earlier.ts
var EARLIER_PAGE = 20;
var lastSpoke = (session) => session.execution?.endedAt ?? session.activeAt;
var starterOfListed = (session) => {
  if (session.remoteParent)
    return session.remoteParent;
  return session.parentSessionId === null ? null : { environmentId: session.environmentId, sessionId: session.parentSessionId };
};
var endedAgentsUnder = (live, listed, parent) => {
  const liveKeys = new Set(live.map(sessionKey));
  const byStarter = new Map;
  const seen = new Set;
  for (const session of [...live, ...listed]) {
    const key = sessionKey(session);
    if (seen.has(key))
      continue;
    seen.add(key);
    const starter = starterOfListed(session);
    if (starter === null)
      continue;
    const starterKey = sessionKey(starter);
    const children = byStarter.get(starterKey);
    if (children)
      children.push(session);
    else
      byStarter.set(starterKey, [session]);
  }
  const visited = new Set([sessionKey(parent)]);
  const ended = [];
  const walk = (ref) => {
    for (const child of byStarter.get(sessionKey(ref)) ?? []) {
      const key = sessionKey(child);
      if (visited.has(key))
        continue;
      visited.add(key);
      if (!liveKeys.has(key))
        ended.push(child);
      walk(child);
    }
  };
  walk(parent);
  return ended.sort((a, b) => lastSpoke(b) - lastSpoke(a) || a.sessionId.localeCompare(b.sessionId));
};

// packages/state/src/github-pull.ts
var githubPull = (url) => {
  const match = /^https?:\/\/github\.com\/([^/]+\/[^/]+)\/pull\/(\d+)(?:[/?#]|$)/i.exec(url);
  return match ? { repository: match[1].toLowerCase(), number: match[2] } : null;
};
var PULL_LABELS = {
  open: "Open",
  draft: "Draft",
  merged: "Merged",
  closed: "Closed"
};
var pullColor = (t, state) => ({ open: t.ansi2, draft: t.muted, merged: t.ansi5, closed: t.ansi1 })[state];
var GITHUB = "github.com/";
var githubRepositories = (repositories) => repositories.flatMap(({ path, identity }) => identity?.startsWith(GITHUB) ? [{ path, name: identity.slice(GITHUB.length) }] : []);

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

// packages/state/src/project-status.ts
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
var waitsForYou = (status) => status === "blocked" || status === "error";
var isAsking = (agent) => agent.session.needs === "answer" || agent.status === "blocked";
var waitingAgents = (state, attention, requests) => {
  const listed = new Set;
  for (const { environmentId, sessionId, resolvedAt } of attention) {
    if (sessionId !== null && resolvedAt === null)
      listed.add(sessionKey({ environmentId, sessionId }));
  }
  return state.sessions.filter((agent) => {
    const { session } = agent;
    if (isDisconnected(state, session.environmentId))
      return false;
    if (agent.status === "blocked" || requests?.has(sessionKey(session)))
      return true;
    if (listed.has(sessionKey(session)))
      return false;
    if (session.needs === "answer")
      return true;
    if (session.parentSessionId !== null || session.remoteParent)
      return false;
    if (session.needs === undefined)
      return waitsForYou(shownStatus(agent));
    return session.needs === "look" && (shownStatus(agent) === "error" || failureOf(session) !== null);
  });
};
var failureLine = (agent) => {
  const summary = failureOf(agent.session);
  return shownStatus(agent) === "error" && summary ? firstLine(summary.trim()) : null;
};
var focusOfStatus = {
  idle: null,
  working: "working",
  blocked: "stuck",
  done: null,
  error: "stuck",
  unknown: null
};
var workingAgentCount = (rows, attention) => {
  const open = attention.filter((ask) => ask.resolvedAt === null && ask.sessionId !== null);
  return rows.filter(({ session }) => focusOfStatus[shownStatus(session)] === "working" && !open.some((ask) => sameSession({ environmentId: ask.environmentId, sessionId: ask.sessionId }, session.session))).length;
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
var environmentNote = (environments, m) => m.status === "needs_login" ? `${m.name} needs a login: run ${loginCommand(environments, m)}` : [m.name, m.status.replaceAll("_", " "), m.why ?? ""].filter((part) => part !== "").join(" · ");
var projectOfflineEnvironments = (group, environments) => {
  if (!group)
    return [];
  return environments.filter((m) => m.status !== "connected" && group.members.some((member) => member.environmentId === m.environmentId));
};

// packages/state/src/panel-file.ts
var issueFile = (environmentId, issue) => ({
  path: `issue:${environmentId}:${issue.issueId}`,
  on: null,
  issue: { issueId: issue.issueId, number: issue.number, environmentId }
});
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

// packages/state/src/issues.ts
var pullStateOf = (pull) => pull.known?.state ?? null;
var isOpenPull = (pull) => {
  const state = pullStateOf(pull);
  return state === "open" || state === "draft";
};
var hasPull = (issue) => issue.artifacts.some((reference) => githubPull(reference) !== null);
var pullOf = (reference, pulls) => {
  const parsed = githubPull(reference);
  if (parsed === null)
    return null;
  const number = Number(parsed.number);
  const repo = parsed.repository.toLowerCase();
  const known = pulls.find((row) => row.number === number && row.repository.toLowerCase() === repo) ?? null;
  return { url: reference, number, known };
};
var issuePulls = (issue, pulls) => issue.artifacts.flatMap((reference) => {
  const pull = pullOf(reference, pulls);
  return pull === null ? [] : [pull];
});
var agentRank = (status) => {
  if (waitsForYou(status))
    return 0;
  if (status === "done")
    return 1;
  return status === "working" ? 2 : 3;
};
var issueParts = (issue, links) => {
  const pulls = links.pulls ?? [];
  const files = [];
  const linkedPulls = [];
  const externalLinks = [];
  for (const reference of issue.artifacts) {
    const rel = artifactRelPath(reference);
    if (rel !== null) {
      const heading = links.headings.get(rel);
      files.push({ path: rel, title: heading && heading !== "" ? heading : fileName(rel) });
    } else {
      const pull = pullOf(reference, pulls);
      if (pull !== null)
        linkedPulls.push(pull);
      else
        externalLinks.push(reference);
    }
  }
  const agents = [];
  const ended = [];
  for (const ref of issue.sessions) {
    const key = sessionKey(ref);
    const live = links.live.get(key);
    if (live !== undefined) {
      agents.push(live);
      continue;
    }
    const past = links.past.get(key);
    if (past !== undefined && past !== null) {
      ended.push({
        environmentId: ref.environmentId,
        sessionId: ref.sessionId,
        title: past.title,
        harness: past.harness ?? "",
        activeAt: past.activeAt ?? null,
        isArchived: past.state === "archived"
      });
    } else {
      ended.push({
        environmentId: ref.environmentId,
        sessionId: ref.sessionId,
        title: "",
        harness: "",
        activeAt: null,
        isArchived: false
      });
    }
  }
  agents.sort((a, b) => agentRank(shownStatus(a)) - agentRank(shownStatus(b)) || (b.session.activeAt ?? 0) - (a.session.activeAt ?? 0));
  ended.sort((a, b) => (b.activeAt ?? -1) - (a.activeAt ?? -1));
  return { agents, ended, files, pulls: linkedPulls, links: externalLinks };
};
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
var isNarrowed = ({ query, statuses }) => query.trim() !== "" || statuses.size > 0;
var issueFold = (status, empty, filter) => {
  const key = filter.view === "board" ? "column-" + status : status;
  const folded = empty || !isNarrowed(filter) && isClosedIssue(status);
  return { key, folded: folded !== filter.flipped.has(key) };
};
var revealIssue = (panel, status) => {
  const flipped = new Set(panel.flipped);
  const { key, folded } = issueFold(status, false, {
    view: panel.issuesView,
    query: "",
    statuses: new Set,
    flipped
  });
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
var closeTab = (open, tab) => {
  const at = open.indexOf(tab);
  if (at < 0 || open.length < 2 || tab === PINNED_TAB)
    return { open, next: null };
  const rest = open.filter((other) => other !== tab);
  return { open: rest, next: rest[Math.min(at, rest.length - 1)] ?? null };
};

// packages/state/src/panel-state.ts
var isPanelTab = (item) => ALL_TABS.some((tab) => tab === item);
var isListTab = (tab) => tab === "issues" || tab === "prs" || tab === "library";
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
var listOpen = (state, tab) => state.lists?.open?.[tab] ?? null;
var listShown = (state, tab) => !(state.lists?.hidden?.includes(tab) ?? false);
var listBack = (state, tab) => {
  if (!state.lists?.open?.[tab])
    return state;
  const nextOpen = { ...state.lists.open };
  delete nextOpen[tab];
  return { ...state, lists: { open: nextOpen, hidden: state.lists.hidden ?? [] } };
};
var toggleList = (state, tab) => {
  const current = state.lists?.hidden ?? [];
  const hidden = current.includes(tab) ? current.filter((each) => each !== tab) : [...current, tab];
  return { ...state, lists: { open: state.lists?.open ?? {}, hidden } };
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
var replacePanel = (panels, key, next) => ({
  ...panels,
  [key]: next
});
var patchPanel = (panels, key, patch, hasRepository) => ({
  ...panels,
  [key]: { ...projectPanel(panels, key, hasRepository), ...patch }
});
var visibleDoc = (state) => isPanelTab(state.active) ? null : state.active;
var isInspectorTab = (item) => isPanelTab(item) && item !== "files" && item !== "changes" && item !== "prs";
var openItem = (state, item, keep = false) => {
  if (isPanelTab(item))
    return {
      ...state,
      active: item,
      open: isPinnedTab(item) || state.open.includes(item) ? state.open : [...state.open, item]
    };
  const listTab = listTabOf(item);
  if (listTab !== null) {
    if (!keep) {
      const lists = { open: { ...state.lists?.open, [listTab]: item }, hidden: state.lists?.hidden ?? [] };
      return openItem({ ...state, lists }, listTab, true);
    }
    if (sameFile(listOpen(state, listTab), item))
      state = listBack(state, listTab);
  }
  const { files, preview } = state;
  const existing = files.find((file) => sameFile(file, item));
  if (existing)
    return {
      ...state,
      active: item,
      files: item.project || item.issue ? files.map((file) => file === existing ? item : file) : files,
      preview: keep && sameFile(item, preview) ? null : preview
    };
  return {
    ...state,
    active: item,
    files: preview && !keep ? files.map((file) => sameFile(file, preview) ? item : file) : [...files, item],
    preview: keep ? preview : item
  };
};
var selectItem = (state, item) => {
  if (isPanelTab(item))
    return openItem(state, item);
  const existing = state.files.find((file) => sameFile(file, item));
  if (existing)
    return { ...state, active: existing };
  return openItem(state, item, false);
};
var closeItem = (state, item) => {
  if (isPanelTab(item)) {
    const cleared = isListTab(item) ? listBack(state, item) : state;
    const { open, next } = closeTab(cleared.open, item);
    return { ...cleared, open, active: item === cleared.active && next !== null ? next : cleared.active };
  }
  const at = state.files.findIndex((file) => sameFile(file, item));
  const files = state.files.filter((file) => !sameFile(file, item));
  const rest = { ...state, files, preview: sameFile(item, state.preview) ? null : state.preview };
  if (!sameFile(item, visibleDoc(state)))
    return rest;
  const next = files[Math.min(at, files.length - 1)];
  return next ? selectItem(rest, next) : openItem(rest, item.pull ? "prs" : item.issue ? "issues" : item.project ? "library" : "files");
};

// packages/state/src/start.ts
var issueTask = (number, title) => ({
  name: `I-${number} ${title}`,
  words: `Work on I-${number}: ${title}
`
});
var pullTask = (number, title, branch) => ({
  name: `#${number} ${title}`,
  words: `Work on pull request #${number}: ${title}
Start from its branch, ${branch}, in a worktree of its own.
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

// packages/state/src/review.ts
var EMPTY_READY = { agents: [], issues: [] };
var sessionNeeds = (session) => {
  const status = shownStatus(session);
  const raw = session.session.needs;
  if (raw === "look" && (status === "error" || failureOf(session.session) !== null))
    return "answer";
  if (raw !== undefined)
    return raw;
  if (status === "done")
    return "look";
  return waitsForYou(status) ? "answer" : null;
};
var seenStamp = (session) => `${session.session.activeAt ?? 0}:${session.session.execution?.executionId ?? ""}`;
var isHelper = (session) => session.parent !== null || session.session.parentSessionId !== null || Boolean(session.session.remoteParent);
var isFinishedHelper = (session) => {
  if (session.away || isBusy(shownStatus(session)) || sessionNeeds(session) === "answer")
    return false;
  return sessionNeeds(session) === "look" || session.session.execution?.outcome === "completed";
};
var CLOSING = new Set(['"', "'", "”", "’", ")", "]", "」", "』", "）", "】"]);
var CJK_END = new Set(["。", "！", "？"]);
var ASCII_END = new Set([".", "!", "?"]);
var firstSentence = (text) => {
  const line = text.split(`
`).map((each) => each.trim()).find((each) => each !== "");
  if (line === undefined)
    return null;
  const chars = [...line];
  const offsets = [];
  let pos = 0;
  for (const ch of chars) {
    offsets.push(pos);
    pos += ch.length;
  }
  offsets.push(pos);
  for (let i = 0;i < chars.length; i++) {
    const ch = chars[i];
    if (CJK_END.has(ch)) {
      let end = i + 1;
      while (end < chars.length && CLOSING.has(chars[end]))
        end++;
      return line.slice(0, offsets[end]);
    }
    if (ASCII_END.has(ch)) {
      let end = i + 1;
      while (end < chars.length && CLOSING.has(chars[end]))
        end++;
      const next = chars[end];
      if (next === undefined || /\s/.test(next) || next === "…")
        return line.slice(0, offsets[end]);
    }
  }
  return line;
};
var replySentence = (session, replies) => {
  const summary = session.session.execution?.summary?.trim() ?? "";
  if (summary !== "")
    return firstSentence(summary);
  for (let i = replies.length - 1;i >= 0; i--) {
    const each = replies[i];
    if (sameSession(each, session.session)) {
      const text = each.reply.reply.trim();
      if (text !== "")
        return firstSentence(text);
    }
  }
  return null;
};
var starterIn = (session, byKey, topKeys) => {
  const visited = new Set([sessionKey(session.session)]);
  let current = session;
  for (;; ) {
    const starter = starterOf(current);
    if (starter === null)
      return null;
    const key = sessionKey(starter);
    if (visited.has(key))
      return null;
    visited.add(key);
    if (topKeys.has(key))
      return key;
    const parent = byKey.get(key);
    if (parent === undefined)
      return null;
    current = parent;
  }
};
var readyToReview = (sessions, issues, replies, isSeen) => {
  const byKey = new Map(sessions.map((session) => [sessionKey(session.session), session]));
  const tops = sessions.filter((s) => !isHelper(s) && !s.away && sessionNeeds(s) === "look" && !isBusy(shownStatus(s)) && !isSeen(s)).sort((a, b) => (b.session.activeAt ?? 0) - (a.session.activeAt ?? 0) || a.session.sessionId.localeCompare(b.session.sessionId));
  const topKeys = new Set(tops.map((s) => sessionKey(s.session)));
  const childrenByParent = new Map;
  for (const session of sessions) {
    if (!isHelper(session) || !isFinishedHelper(session) || isSeen(session))
      continue;
    const parent = starterIn(session, byKey, topKeys);
    if (parent === null)
      continue;
    const list = childrenByParent.get(parent);
    if (list)
      list.push(session);
    else
      childrenByParent.set(parent, [session]);
  }
  const agents = tops.map((session) => {
    const linked = issues.filter((issue) => issue.sessions.some((ref) => sameSession(ref, session.session))).sort((a, b) => Number(isClosedIssue(a.status)) - Number(isClosedIssue(b.status)) || b.number - a.number);
    const seenDocs = new Set;
    const documents = [];
    for (const issue of linked) {
      for (const reference of issue.artifacts) {
        const path = artifactRelPath(reference);
        if (path !== null && !seenDocs.has(path)) {
          seenDocs.add(path);
          documents.push({ issue, path });
        }
      }
    }
    const kids = (childrenByParent.get(sessionKey(session.session)) ?? []).sort((a, b) => a.session.createdAt - b.session.createdAt || a.session.sessionId.localeCompare(b.session.sessionId));
    const children = kids.map((child) => ({
      session: child,
      reply: replySentence(child, replies)
    }));
    return {
      session,
      reply: replySentence(session, replies),
      issues: linked,
      documents,
      children
    };
  });
  const hasOwnAgent = (issue) => issue.sessions.some((ref) => {
    const live = byKey.get(sessionKey(ref));
    return live === undefined || !isHelper(live);
  });
  const remaining = issues.filter((issue) => issue.status === "in_review" && !hasOwnAgent(issue)).sort((a, b) => b.updatedAt - a.updatedAt || b.number - a.number);
  return { agents, issues: remaining };
};
var agentPull = (sessionBranch, worktreeBranch, base, issues, pulls) => {
  const isBase = (branch) => base !== null && base !== undefined ? branch === base : branch === "main" || branch === "master";
  const isOpen = (state) => state === "open" || state === "draft";
  const candidates = [...worktreeBranch ? [worktreeBranch] : [], ...sessionBranch.split(",")].flatMap((raw) => {
    const branch = raw.trim();
    return branch !== "" && !isBase(branch) ? [branch] : [];
  });
  for (const branch of candidates) {
    let best = null;
    for (const row of pulls) {
      if (row.branch !== branch)
        continue;
      if (best === null || Number(isOpen(row.state)) > Number(isOpen(best.state)) || isOpen(row.state) === isOpen(best.state) && (row.updatedAt > best.updatedAt || row.updatedAt === best.updatedAt && row.number > best.number)) {
        best = row;
      }
    }
    if (best !== null)
      return { url: best.url, number: best.number, known: best };
  }
  let best = null;
  for (const issue of issues) {
    for (const pull of issuePulls(issue, pulls)) {
      if (best === null || Number(isOpenPull(pull)) > Number(isOpenPull(best)) || isOpenPull(pull) === isOpenPull(best) && (Number(pull.known !== null) > Number(best.known !== null) || Boolean(pull.known) === Boolean(best.known) && pull.number > best.number)) {
        best = pull;
      }
    }
  }
  return best;
};
var reviewPullsKey = (groupKey, ready) => {
  const hasLinked = ready.agents.some((agent) => agent.issues.some(hasPull)) || ready.issues.some(hasPull);
  if (!hasLinked)
    return null;
  const parts = [groupKey];
  for (const agent of ready.agents) {
    parts.push(`${sessionKey(agent.session.session)}@${seenStamp(agent.session)}`);
    for (const issue of agent.issues) {
      const urls = issue.artifacts.filter((ref) => githubPull(ref) !== null);
      parts.push(`${issue.issueId}:${urls.join(",")}`);
    }
  }
  parts.push("---");
  for (const issue of ready.issues) {
    const urls = issue.artifacts.filter((ref) => githubPull(ref) !== null);
    parts.push(`${issue.issueId}:${urls.join(",")}`);
  }
  return parts.join("|");
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/index.ts
import { ScrollHandle as ScrollHandle2 } from "gpui-base";
import {
  View
} from "gpui-kit";
import { checking as checking6, exec as exec6, nextCommand, notify as notify5, panes as panes4, settings as settings2, terminals as terminals3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/beside.ts
import { h_resizable, resizable_panel } from "gpui-base";
import { div as div3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/beside-bounds.ts
var NARROW_LIST = 720;
var LIST_MIN = 176;
var LIST_MAX = 420;
var LIST_DEFAULT = 320;
var LIBRARY_SIDE = 280;
var CONTENT_MIN = 216;
var WIDE_LIST_ROWS = 380;
var DOUBLE_SLOP = 4;
var DOUBLE_MS = 500;

class RecentListOpen {
  press = null;
  opened = null;
  notePress(point, now = Date.now()) {
    this.press = { point, at: now };
  }
  clearPress() {
    this.press = null;
  }
  record(tab, file, now = Date.now()) {
    if (this.press === null || now - this.press.at > DOUBLE_MS) {
      this.opened = null;
      return;
    }
    this.opened = { tab, file, point: this.press.point, at: this.press.at };
  }
  take(tab, point, now = Date.now()) {
    const last = this.opened;
    this.opened = null;
    if (last === null || tab === null || last.tab !== tab)
      return null;
    if (now - last.at > DOUBLE_MS)
      return null;
    if (Math.abs(point.x - last.point.x) > DOUBLE_SLOP || Math.abs(point.y - last.point.y) > DOUBLE_SLOP)
      return null;
    return last.file;
  }
  clear() {
    this.opened = null;
  }
}
var isNarrowList = (room) => room > 0 && room < NARROW_LIST;
var listBounds = (room, wanted) => {
  const max = room > 0 ? Math.max(LIST_MIN, Math.min(LIST_MAX, room - CONTENT_MIN)) : LIST_MAX;
  const clamped = Math.max(LIST_MIN, Math.min(LIST_MAX, wanted));
  return { size: Math.min(clamped, max), min: LIST_MIN, max };
};

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { svg as svg2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
import { div } from "gpui-kit";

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
var environmentName = (place) => place.label === null ? "This computer" : placeLabel(place.environmentId, place.label) ?? "Remote environment";
var sessionName = (session, label) => {
  const title = session.title === session.sessionId ? "Untitled session" : session.title;
  return controlName(title, undefined, placeLabel(session.environmentId, label));
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);
var oneLine = (text) => div().min_w(0).truncate().child(text);
var readableLine = (id, text, name = text) => button(id, name).role("label").tab_stop(false).min_w(0).child(oneLine(text));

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
var PANEL_INSET = 8;
var CARD_INSET_X = 8;
var CARD_INSET_Y = 6;
var CONTROL_INSET_X = 8;
var TAG_INSET_X = 6;
var SECTION_GAP = 8;
var CARD_STACK_GAP = 4;
var CARD_PART_GAP = 4;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var ROW_HEIGHT = 24;
var MENU_ROW_H = 28;
var MENU_PAD = 4;
var HEADING_HEIGHT = 28;
var TOOLBAR_HEIGHT = 36;
var CARD_ROW_HEIGHT = 36;
var TAG_HEIGHT = 20;
var COLUMN_WIDTH = 220;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};
var hoverFill = (t) => t.border.length === 7 ? `${t.border}80` : t.border;
var raisedSurface = (t, el) => el.rounded(CARD_RADIUS).border(1).border_color(t.border).bg(t.surface);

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
var icon = (name) => name.endsWith(".svg") ? name : `mods/vibest-sidebar/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.border)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/beside.ts
var backButton = (t, id, onBack) => iconButton(t, id, "chevron-left", "Back to the list", onBack).tooltip("Back to the list");
var listToggleButton = (t, id, shown, onToggle) => {
  const label = shown ? "Hide list" : "Show list";
  return iconButton(t, id, shown ? "panel-right-shown" : "panel-right", label, onToggle, { on: shown }).tooltip(label);
};
var besideLayout = (id, detail, list, room, wanted, onResize) => {
  if (list === null)
    return div3().flex_1().min_h(0).size_full().child(detail);
  const { size, min, max } = listBounds(room, wanted);
  return h_resizable(id).flex_1().min_h(0).on_resize((sizes, cx) => {
    const next = sizes[1];
    if (next !== undefined && next > 0)
      onResize(Math.max(LIST_MIN, Math.min(LIST_MAX, next)), cx);
  }).child(resizable_panel().child(detail)).child(resizable_panel().size(size).size_range(min, max).child(list));
};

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
var commitRange = async (cwd, on, compared, tip) => {
  const merged = await exec("git", [...READ, "merge-base", compared, tip], { cwd, on });
  if (merged.code !== 0)
    return null;
  const base = merged.stdout.trim();
  if (base === "")
    return null;
  const count = Number(await git(cwd, on, ["rev-list", "--count", `${base}..${tip}`, "--"]));
  return count > 0 ? { count, range: [base, tip] } : null;
};
var readReviewWork = async (cwd, on) => {
  const [statusRaw, refs] = await Promise.all([
    git(cwd, on, ["status", "--porcelain=v2", "--branch"]),
    git(cwd, on, ["for-each-ref", "--format=%(refname)%09%(symref)", ...BASE_REFS])
  ]);
  const status = parseStatus(statusRaw);
  const base = compareBase(refs);
  const range = base === null ? null : await commitRange(cwd, on, base, "HEAD").catch(() => null);
  const against = range ? range.range[0] : "HEAD";
  const files = await readChanged(cwd, on, [against], true).catch(() => []);
  return { branch: status.branch, base, totals: changeTotals(files) };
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
var sameEntry = (a, b) => sameSession(a, b) && a.title === b.title && a.topLevel === b.topLevel && a.running === b.running;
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
var mergeEntry = (prev, next) => ({
  kind: "session",
  environmentId: prev.environmentId,
  sessionId: prev.sessionId,
  title: next.title || prev.title,
  topLevel: next.topLevel,
  running: next.running
});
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
  addedProject: "vibest.environment.added-project"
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
var overTab = (focus) => focus?.pane === null ? focus.terminal : null;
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
var resolveSessionInFront = (groups, sessions, allPanes, focus) => {
  const over = overTab(focus);
  const session = over === null ? undefined : sessions.find((s) => s.address === over);
  const group = session && groups.find((g) => g.sessions.includes(session));
  return group ? { kind: "session", group, session } : resolveFocusedVibestSession(groups, sessions, allPanes, focus);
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

// packages/state/src/attention.ts
var oneLine2 = (text) => text.replace(/\s+/g, " ").trim();
var attentionTarget = (group, item) => {
  const here = group.sessions.filter((s) => s.session.environmentId === item.environmentId && s.session.projectId === item.projectId && s.address !== null);
  const session = item.sessionId === null ? mainSession(group.tops.filter((s) => here.includes(s))) : here.find((s) => s.session.sessionId === item.sessionId) ?? null;
  return { session, environmentId: item.environmentId, fresh: true };
};
var issueUpdate = (updates, item) => updates.find((u) => u.environmentId === item.environmentId && u.issueId === item.issueId) ?? null;

// packages/state/src/automations.ts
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
var ago = (at, now) => {
  const text = relativeTime(at, now);
  return text === "now" ? text : `${text} ago`;
};
var fenced = (text, language = "") => {
  const longest = Math.max(0, ...[...text.matchAll(/`+/g)].map((m) => m[0].length));
  const fence = "`".repeat(Math.max(3, longest + 1));
  return `${fence}${language}
${text}
${fence}`;
};

// packages/state/src/asked.ts
var waiting = (state, attention, requests, read) => {
  const byAgent = new Map;
  for (const request of requests) {
    const key = sessionKey(request);
    const known = byAgent.get(key);
    if (known)
      known.push(request);
    else
      byAgent.set(key, [request]);
  }
  const agents = waitingAgents(state, attention, new Set(byAgent.keys())).flatMap((agent) => {
    const { environmentId, projectId, activeAt } = agent.session;
    const open = byAgent.get(sessionKey(agent.session)) ?? [undefined];
    return open.map((request) => {
      const { line, more, facts = [] } = asked(agent, request && read?.(request));
      return {
        agent,
        environmentId,
        projectId,
        updatedAt: request?.createdAt ?? activeAt,
        summary: line,
        more,
        facts,
        ...request && { requestId: request.requestId }
      };
    });
  });
  return [...attention, ...agents].sort((a, b) => b.updatedAt - a.updatedAt);
};
var PATCH = /^--- .*\n\+\+\+ /;
var ACTIONS = new Map([
  ["command", "Run a command"],
  ["edit", "Edit a file"],
  ["read", "Read a file"],
  ["search", "Search"],
  ["web", "Access the web"],
  ["agent", "Start an agent"]
]);
var askedInForm = ({ title, description, metadata, facts, fields }) => {
  if (metadata.kind === "plan") {
    const heading = artifactHeading(description ?? "");
    return { line: heading ? `${title}: ${heading}` : title, facts, more: description || null };
  }
  const more = fields.flatMap((field, i) => [
    i ? field.description ?? "" : "",
    (field.options ?? []).map(({ label }) => `- ${label}`).join(`
`)
  ]).filter(Boolean).join(`

`);
  return { line: fields[0]?.description ?? title, facts, more: more || null };
};
var asked = (agent, request) => {
  if (!request)
    return {
      line: isAsking(agent) ? "Waits for your answer" : failureLine(agent) ?? "Stopped with an error",
      more: null
    };
  if ("fields" in request)
    return askedInForm(request);
  const { action, facts } = request;
  const folder = agent.session.directory + "/";
  const title = request.title.startsWith(folder) ? request.title.slice(folder.length) : request.title;
  const detail = request.detail.trimEnd();
  const verb = ACTIONS.get(action);
  const repeats = action === "command" && detail.startsWith(title.replace(/…$/, ""));
  return {
    line: !verb ? title || action : !title || repeats ? verb : `${verb}: ${title}`,
    facts,
    more: detail ? fenced(detail, action === "edit" && PATCH.test(detail) ? "diff" : "") : null
  };
};

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var readRequests = async (session, read, known) => {
  const requests = await read(session).catch(() => null);
  if (!requests)
    return { status: "failed", refs: known.filter((ref) => sameSession(ref, session)), requests };
  const { environmentId, sessionId, activeAt } = session;
  const refs = requests.map(({ id }) => ({ environmentId, sessionId, requestId: id, createdAt: activeAt }));
  return { status: "ready", refs, requests };
};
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
  if (String(shared3(SYNC_KEY) ?? "") !== raw)
    setShared3(SYNC_KEY, raw);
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
var sessionInFront = (groups, sessions, allPanes) => heldSession(groups) ?? resolveSessionInFront(groups, sessions, allPanes, activeFocus());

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
var launch = async (projectId, payload, environmentId) => {
  const result = await call("session.launch", { payload, environmentId, projectId });
  return result === null ? null : { environmentId, sessionId: result.sessionId };
};
var markSeen = async ({ sessionId, environmentId }) => {
  await call("session.markSeen", { params: { sessionId }, environmentId });
};
var sessionRequests = async ({ sessionId, environmentId }) => {
  const session = { params: { sessionId }, environmentId };
  const [permissions, forms] = await Promise.all([
    call("experimental.session.permission.list", session),
    call("experimental.session.form.list", session)
  ]);
  return [...permissions?.data ?? [], ...forms?.data ?? []];
};
var answerSession = async ({ sessionId, environmentId, requestId }, payload) => {
  if ("decision" in payload)
    await call("experimental.session.permission.reply", { environmentId, params: { sessionId, requestId }, payload });
  else
    await call("experimental.session.form.reply", { environmentId, params: { sessionId, formId: requestId }, payload });
};
var replyAttention = async (projectId, environmentId, attentionId, message) => {
  await call("attention.resolve", { payload: { attentionId, message }, projectId, environmentId });
};
var resolveAttention = async (projectId, environmentId, attentionId) => {
  await call("attention.resolve", { payload: { attentionId }, projectId, environmentId });
};
var attentionUi = async (projectId, environmentId, attentionId) => call("experimental.attention.ui", { params: { attentionId }, projectId, environmentId });
var everyPage = async (page, cursor) => {
  const current = await page(cursor);
  const rest = current?.cursor.next === undefined ? [] : await everyPage(page, current.cursor.next);
  return [...current?.data ?? [], ...rest];
};
var updateIssue = async ({ issueId, projectId }, environmentId, payload) => {
  await call("issue.update", { params: { issueId }, projectId, environmentId, payload });
};
var linkedSession = async ({ sessionId, environmentId }) => (await call("session.get", { params: { sessionId }, environmentId }))?.session;
var issueOf = async (projectId, environmentId, issueId) => (await call("issue.get", { params: { issueId }, projectId, environmentId }))?.issue ?? null;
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
var LIMIT = "500";
var projectStoppedSessions = (projectId, environmentId) => everyPage((cursor) => call("session.list", {
  query: { stopped: "true", archived: "false", limit: LIMIT, cursor },
  projectId,
  environmentId
}));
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
var hasRepository = (key, member) => hasRepositories(member ?? panelProject().groups.flatMap((group) => group.members).find((each) => memberKeyOf(each) === key) ?? null);
var readPanel = (key = panelProject().key, member) => projectPanel(viewState.panels.get(), key, () => hasRepository(key, member));
var panelShownAt = () => Number(shared6(SIGNAL.panelShownAt) ?? 0);
var setPanel = (next, key = panelProject().key) => {
  viewState.panels.setIfChanged(replacePanel(viewState.panels.get(), key, next));
};
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch, () => hasRepository(key)));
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
  setPanel(openItem(readPanel(key), item, keep), key);
  if (panelMode(liveLayout()) === "chat")
    setPanelMode("panel");
};
var showPanelTab = (tab) => showItem(tab);
var listBackPanel = (tab, key) => setPanel(listBack(readPanel(key), tab), key);
var toggleListPanel = (tab, key) => setPanel(toggleList(readPanel(key), tab), key);
var showPanelFile = (file, keep = false, key) => showItem(file, keep, key);
var showPanelChanges = (target) => {
  setShared5(SIGNAL.changesTarget, target ? JSON.stringify(target) : "clear");
  showItem("changes");
  if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
    setPanelMode("split");
};
var openPanelIssue = (environmentId, issue, keep = false, key) => {
  showItem(issueFile(environmentId, issue), keep, key);
  if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
    setPanelMode("split");
};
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
var closePanelItem = (item) => setPanel(closeItem(readPanel(), item));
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

// packages/state/src/project-mark.ts
var COLORS = ["#22a99a", "#e3814f", "#5b8def", "#8b7cf6", "#3fae6a", "#d9649a"];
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
import { appHome as appHome2, exec as exec2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex2 } from "gpui-base";
import { div as div4, image as image2 } from "gpui-kit";
var SIDEBAR_TILE = 18;
var TILE = SIDEBAR_TILE;
var LETTERS = 0.46;
var BADGE = 10;
var badged = (size, body, badge, ring, name) => div4().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div4().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));
var appTile = (mark, picture, badge, ring, name, size = TILE) => badged(size, picture === null ? tile(size, mark.color, div4().text_size(size * LETTERS).font_semibold().text_color("#ffffff").child(mark.text)) : tile(size, "#ffffff", image2(picture).size(size - 2).rounded(tileRadius(size) - 1)), badge, ring, name);

// apps/vibest-herdr-app-layout/src/shared/project-tile.ts
var ICONS = "cache/vibest-icons";
var COPY_FIRST = 'to=$1; shift; for f in "$@"; do [ -f "$f" ] || continue; ext=${f##*.}; mkdir -p "${to%/*}"; cmp -s "$f" "$to.$ext" || cp "$f" "$to.$ext"; printf %s "$ext"; exit 0; done';
var favicon = async (directory) => {
  const name = `${ICONS}/${directory.replaceAll(/[^A-Za-z0-9]+/g, "_")}`;
  const candidates = FAVICONS.map((file) => `${directory}/${file}`);
  const copied = await exec2("sh", ["-c", COPY_FIRST, "favicon", `${appHome2()}/${name}`, ...candidates]);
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

// apps/vibest-herdr-app-layout/src/shared/first-start-now.ts
import { machines, shared as shared7, spaces as spaces3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared as setShared6, shared as shared8 } from "herdr";
var OPEN_MENU_KEY = SIGNAL.openMenu;
var openMenu = (spec) => {
  const menu = `${Date.now()}:${Math.random()}`;
  setShared6(OPEN_MENU_KEY, menu);
  openOverlay({ ...spec, props: { ...spec.props, menu } });
};

// apps/vibest-herdr-app-layout/src/shared/harness-visual.ts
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

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_SIZE = 14;
var terminalFont = () => String(settings().font ?? "");
var terminalFontSize = () => Number(settings().font_size ?? HERDR_TERMINAL_SIZE);
var TITLE = 16;
var BODY = 14;
var META = 12;
var BODY_LINE_PX = 20;
var BODY_LINE = "20px";
var META_LINE = "16px";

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
var takeOverviewAttention = () => {
  if (!shared9(SIGNAL.hubItem))
    return false;
  setShared7(SIGNAL.hubItem, null);
  return true;
};
var showProjectHome = (group, environmentId = group.members[0].environmentId) => {
  remember(group.key);
  clearPanelFocus();
  setStart(null);
  setShared7(SIGNAL.homeEnvironment, environmentId);
  run2("layout.select", { stack: MAIN, child: PROJECT_HOME });
  if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
    setPanelMode("split");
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
var startWithTask = (group, task, environmentId) => {
  leaveFullPanel();
  newTop(group, true, environmentId, task);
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

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/chosen-color.ts
var chosenColor = (background, selected, isLight) => {
  if (selected.toLowerCase() !== background.toLowerCase())
    return selected;
  return isLight ? "#0000000f" : "#ffffff14";
};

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
  return { ...colors, selected: chosenColor(colors.background, colors.selected, isLight(colors)) };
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
import { notify as notify2, readTextFile as readTextFile2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/file-editor.ts
import { EditorState, TextView, v_flex } from "gpui-base";
import { theme as theme2 } from "herdr";
var markdownView = (id, text, color, size, top = 16) => v_flex().id(`${id}-scroll`).size_full().min_h(0).overflow_y_scrollbar().px(16).pt(top).pb(16).text_size(size).text_color(color).line_height("22px").child(TextView.markdown(id, text).selectable(true));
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
var MAX_CHARS = 400000;
var editorState = (path, text, options) => {
  const t = theme2();
  const ext = (path.includes(".") ? path.split(".").pop() ?? "txt" : "txt").toLowerCase();
  const language = options?.languageOverride ?? LANG.get(ext) ?? ext;
  return EditorState.new({
    language,
    readonly: true,
    font_family: terminalFont(),
    font_size: terminalFontSize(),
    value: cut(text, MAX_CHARS, `
… (file truncated)`),
    soft_wrap: options?.softWrap ?? true,
    syntax: {
      keyword: t.ansi5,
      string: t.ansi2,
      comment: t.dim,
      function: t.ansi4,
      type: t.ansi3,
      number: t.ansi1,
      constant: t.ansi6,
      variable: t.foreground,
      operator: t.ansi6,
      punctuation: t.muted,
      boolean: t.ansi1,
      "string.escape": t.ansi6,
      heading: t.ansi4,
      strong: t.foreground,
      emphasis: t.ansi5,
      code: t.ansi2,
      quote: t.muted,
      list: t.ansi6,
      link: t.accent ?? t.ansi4
    }
  });
};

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
  editingOnPage = false;
  endedOpen = new Set;
  listWidth = LIST_DEFAULT;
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
        if (input === this.rename) {
          this.editing = null;
          this.editingOnPage = false;
        }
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
      this.editingOnPage = false;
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
  startRename(issue, cx, onPage = false) {
    this.setMenu("", cx);
    this.editing = issue;
    this.editingOnPage = onPage;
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
    openPanelIssue(bundle.environmentId, found, false, bundle.memberKey);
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
        notify2({ title: "Couldn't update I-" + issue.number, level: "error" });
      });
    });
  }
  sync(member, bundle, state, canRead, filter, focused, openRef = null) {
    this.pullMachine = githubRepositories(member.project.project.repositories).length ? member.machine : undefined;
    this.projectId = member.project.project.projectId;
    this.away = isDisconnected(state, member.environmentId);
    if (this.memberKey !== bundle.memberKey) {
      this.memberKey = bundle.memberKey;
      this.environmentId = bundle.environmentId;
      this.menu = "";
      this.editing = null;
      this.editingOnPage = false;
      this.endedOpen.clear();
      this.details = new IssueDetails;
    }
    const details = this.details;
    details.show(panelShownAt(), window.is_window_active(), focused);
    details.setSessions(state);
    if (!canRead)
      return;
    const { sessions, files } = details.reads(bundle.issues, filter);
    if (openRef !== null) {
      const shown = bundle.issues.find((each) => each.issueId === openRef.issueId);
      if (shown) {
        const extra = details.reads([shown], { query: " ", statuses: new Set, view: "list", flipped: new Set });
        for (const [key, ref] of extra.sessions)
          sessions.set(key, ref);
        for (const rel of extra.files)
          files.add(rel);
      }
    }
    for (const [key, ref] of sessions) {
      this.cx.spawn(async (task) => {
        const session = await linkedSession(ref).catch(() => {
          return;
        });
        if (!session)
          return;
        details.past.set(key, {
          title: session.title,
          state: session.state,
          harness: session.harness,
          activeAt: session.activeAt ?? session.createdAt
        });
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
var isImageFile = (path) => IMAGE_EXTS.has(extensionOf(path));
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
var relativeFilePath = (file, cwd) => {
  const directory = file.project?.directory ?? cwd;
  if (!directory)
    return null;
  const prefix = directory.endsWith("/") ? directory : directory + "/";
  return file.path.startsWith(prefix) ? file.path.slice(prefix.length) : null;
};
var MARK_PRIORITY = new Map([
  ["U", 4],
  ["D", 3],
  ["M", 2],
  ["A", 1]
]);
var MUTED_ENTRIES = new Set(["node_modules", "dist", "build", "target", ".turbo", ".next", ".cache", ".DS_Store"]);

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
var fullDate = (time) => {
  const date = new Date(time);
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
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
import { h_flex as h_flex6, v_flex as v_flex4 } from "gpui-base";
import { div as div8 } from "gpui-kit";
import { exec as exec5, readTextFile as readTextFile4 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex3, v_flex as v_flex2 } from "gpui-base";
import { div as div5, svg as svg3 } from "gpui-kit";
var card = (t, id, name, open, hoveredText = t.foreground) => {
  const row = open === null ? v_flex2().id(id).role("group") : button(id, name).flex_col().items_stretch().cursor_pointer().hover((s) => s.bg(t.hover).text_color(hoveredText)).on_click(open);
  return raisedSurface(t, row.flex_none().p(CARD_INSET_X));
};
var iconPlace = (sign) => h_flex3().w(CHROME_ICON).flex_none().items_center().justify_center().child(sign);
var chevron = (shown) => svg3(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();
var countedLabel = (t, label, count) => h_flex3().gap(INLINE_GAP_TIGHT).items_center().child(div5().text_size(META).font_medium().text_color(t.muted).child(label)).child(div5().text_size(META).text_color(t.muted).child(count));
var sectionLabel = (text, color) => h_flex3().px(CARD_INSET_X).h(HEADING_HEIGHT).gap(INLINE_GAP).items_center().text_size(META).child(div5().font_medium().text_color(color).child(text));
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(ROW_HEIGHT).px(CONTROL_INSET_X).items_center().justify_center().rounded(RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(BODY).line_height(BODY_LINE).font_medium().text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.hover))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/doc-viewer.ts
import { Editor, h_flex as h_flex5, v_flex as v_flex3 } from "gpui-base";
import { div as div6, image as image3 } from "gpui-kit";
import { appHome as appHome3, checking as checking3, exec as exec4, openOverlay as openOverlay4, readTextFile as readTextFile3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
import { exec as exec3, notify as notify3, openOverlay as openOverlay3, run as run3, setShared as setShared8, shared as shared10, spaces as spaces5, terminals as terminals2, window as window4 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/context-menu-items.ts
var CONTEXT_ROW_H = MENU_ROW_H;
var SEPARATOR_H = 9;
var MENU_PAD_Y = 2 * MENU_PAD + 2;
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
      icon: "arrow-up",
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
var fileToolbarContextItems = (input) => {
  const { fullPath, relPath, on, isMarkdown, mdSource, hasEditor, softWrap, git, isMac } = input;
  const top = [];
  if (isMarkdown) {
    top.push({
      kind: "action",
      id: "file-toolbar-toggle-md",
      label: mdSource ? "Preview Markdown" : "View source",
      icon: "file-text",
      action: { kind: "files-toggle-md" }
    });
  }
  if (hasEditor) {
    top.push({
      kind: "action",
      id: "file-toolbar-toggle-wrap",
      label: softWrap ? "Disable soft wrap" : "Enable soft wrap",
      icon: "layers",
      action: { kind: "files-toggle-wrap" }
    });
  }
  if (git) {
    top.push({
      kind: "action",
      id: "file-toolbar-show-changes",
      label: "Show changes",
      icon: "git-compare",
      action: { kind: "show-panel-changes" }
    });
  }
  const bottom = [];
  if (relPath !== null && relPath !== "") {
    bottom.push({
      kind: "action",
      id: "file-toolbar-copy-rel",
      label: "Copy relative path",
      icon: "files",
      action: { kind: "copy-text", text: relPath }
    });
  }
  bottom.push({
    kind: "action",
    id: "file-toolbar-copy-path",
    label: "Copy path",
    icon: "file-text",
    action: { kind: "copy-text", text: fullPath }
  });
  if (isMac && on === null) {
    bottom.push({
      kind: "action",
      id: "file-toolbar-reveal-finder",
      label: "Reveal in Finder",
      icon: "folder",
      action: { kind: "open-finder", path: fullPath, reveal: true }
    });
  }
  return top.length > 0 ? [...top, { kind: "separator" }, ...bottom] : bottom;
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
var openFileToolbarContextMenu = (input) => {
  const isMac = window4()?.platform === "macos";
  openContextMenu(fileToolbarContextItems({ ...input, isMac }), input.relPath ?? input.fullPath);
};
var consumeFilesAction = () => {
  const raw = shared10(FILES_ACTION_KEY);
  if (raw !== "files-toggle-md" && raw !== "files-toggle-wrap")
    return null;
  setShared8(FILES_ACTION_KEY, null);
  return raw;
};

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
import { h_flex as h_flex4 } from "gpui-base";
import { svg as svg4 } from "gpui-kit";
var tint = (hex, alpha) => hex.length === 7 ? `${hex}${alpha}` : hex;
var fileGlyph = (t, path) => {
  const visual = fileVisual(path);
  if (visual.kind === "file")
    return h_flex4().w(CHROME_ICON).flex_none().items_center().justify_center().child(svg4(icon("file")).size(INLINE_ICON).flex_none().text_color(t.muted));
  const mark = visual.badge === "CFG" ? "≡" : visual.badge ?? "▧";
  return h_flex4().w(CHROME_ICON).flex_none().items_center().justify_center().text_size(META).font_medium().text_color(t[visual.color]).child(mark);
};
var fileBadge = (t, nameOrPath, compact = false) => {
  const visual = fileVisual(nameOrPath);
  const color = t[visual.color] ?? t.muted;
  if (visual.kind === "badge" && visual.badge !== null) {
    return h_flex4().min_w(compact ? 26 : 28).h(compact ? 18 : 20).px(3).flex_none().items_center().justify_center().rounded(RADIUS_SMALL).bg(tint(color, "1f")).text_color(color).text_size(META).font_bold().child(visual.badge);
  }
  if (visual.kind === "image") {
    return h_flex4().min_w(compact ? 26 : 28).h(compact ? 18 : 20).px(3).flex_none().items_center().justify_center().rounded(RADIUS_SMALL).bg(tint(color, "1f")).text_color(color).text_size(META).font_bold().child("IMG");
  }
  return h_flex4().w(compact ? 26 : 28).h(compact ? 18 : 20).flex_none().items_center().justify_center().child(svg4(icon("file")).size(INLINE_ICON).flex_none().text_color(color));
};

// apps/vibest-herdr-app-layout/src/shared/image-preview.ts
var PREVIEW_DIR = "cache/vibest-file-preview";
var COPY_LOCAL = 'src=$1; dst=$2; [ -f "$src" ] || exit 1; mkdir -p "${dst%/*}"; cmp -s "$src" "$dst" || cp "$src" "$dst"';
var COPY_REMOTE = 'src=$1; dst=$2; tmp=$dst.$$; mkdir -p "${dst%/*}"; hc exec --on "$3" cat "$src" > "$tmp" || { rm -f "$tmp"; exit 1; }; [ "$(wc -c < "$tmp")" -lt "$4" ] || { rm -f "$tmp"; exit 2; }; mv "$tmp" "$dst"';
var REMOTE_TIMEOUT_MS = 60000;
var HC_EXEC_BYTES = 8 * 1024 * 1024;
var FAILURES = new Map([
  [0, ""],
  [2, "This image is too large to preview from another machine (8 MB or more)"]
]);
var safeName = (text) => text.replaceAll(/[^A-Za-z0-9]+/g, "_");
var previewCachePath = ({ path, on }) => {
  const ext = (path.split(".").pop() ?? "img").toLowerCase().replace(/[^a-z0-9]/g, "");
  const folder = on === null ? PREVIEW_DIR : `${PREVIEW_DIR}/on-${safeName(on)}`;
  return `${folder}/${safeName(path).slice(-80)}.${ext || "img"}`;
};
var copyPreview = async (run, { path, on }, dest) => {
  const copied = on === null ? await run("sh", ["-c", COPY_LOCAL, "preview", path, dest]) : await run("sh", ["-c", COPY_REMOTE, "preview", path, dest, on, String(HC_EXEC_BYTES)], {
    timeout: REMOTE_TIMEOUT_MS
  });
  return FAILURES.get(copied.code) ?? "Unable to load image preview";
};

// apps/vibest-herdr-app-layout/src/shared/page-turn.ts
var LATE_MS = 200;
var LATE_OPACITY = 0.5;
var untilTurned = (page, isLate) => page.when(isLate, (el) => el.opacity(LATE_OPACITY));

// apps/vibest-herdr-app-layout/src/shared/doc-viewer.ts
var emptyLoaded = (message = "") => ({
  state: null,
  markdown: null,
  rawText: null,
  imagePath: null,
  message
});
var NO_PAGE = { key: "", file: null, loaded: emptyLoaded() };

class DocViewer {
  key = "";
  page = NO_PAGE;
  late = false;
  mdSource = false;
  softWrap = true;
  editorFocused = false;
  close() {
    this.page.loaded.state?.release();
    this.page = NO_PAGE;
    this.key = "";
    this.editorFocused = false;
  }
  attachEditor(state, onFocus) {
    state.on("focus", (_e, focused) => {
      this.editorFocused = true;
      onFocus(true);
      focused.notify();
    });
    state.on("blur", (_e, blurred) => {
      this.editorFocused = false;
      onFocus(false);
      blurred.notify();
    });
    return state;
  }
  turn(page, onTurn) {
    this.page.loaded.state?.release();
    this.editorFocused = false;
    this.late = false;
    this.page = page;
    onTurn?.();
  }
  async readImage(file) {
    const cached = previewCachePath(file);
    try {
      const message = await copyPreview(exec4, file, `${appHome3()}/${cached}`);
      return { ...emptyLoaded(message), imagePath: message === "" ? cached : null };
    } catch {
      return emptyLoaded("Unable to load image preview");
    }
  }
  async readText(file, onFocus) {
    try {
      const text = await readTextFile3(file.path, { on: file.on });
      if (text === null)
        return emptyLoaded("This file is no longer available");
      if (text.includes("\x00"))
        return emptyLoaded("Binary file · no text preview");
      const markdown = isMarkdown(file.path) ? markdownDocument(text).body : null;
      const state = markdown === null || this.mdSource ? this.attachEditor(editorState(file.path, text, { softWrap: this.softWrap }), onFocus) : null;
      return { ...emptyLoaded(), rawText: text, markdown, state };
    } catch {
      return emptyLoaded("Cannot preview this file (binary, too large, or unreadable)");
    }
  }
  follow(file, cx, options) {
    this.mdSource = readPanel().mdSource;
    if (!checking3() && options.actionActive) {
      const action = consumeFilesAction();
      const shown = this.page.file;
      if (action === "files-toggle-md" && shown !== null) {
        cx.spawn((spawned) => spawned.sleep(0).then(() => this.toggleMarkdown(shown, spawned, options.onFocus)));
      } else if (action === "files-toggle-wrap") {
        this.toggleWrap(cx);
      }
    }
    const key = file ? `${file.on ?? ""}:${file.path}:${file.shownAt ?? ""}` : "";
    if (key === this.key || checking3())
      return;
    this.key = key;
    options.onOpen?.(file);
    if (file === null) {
      this.turn(NO_PAGE, options.onTurn);
      return;
    }
    const isImage = isImageFile(file.path);
    if (this.page.file === null || isImage) {
      this.turn({ key, file, loaded: emptyLoaded(isImage ? "Loading image…" : "Loading file…") }, options.onTurn);
    }
    cx.timer.after(LATE_MS, (later) => {
      if (this.key !== key || this.page.key === key)
        return;
      this.late = true;
      later.notify();
    });
    cx.spawn(async (spawned) => {
      const loaded = isImage ? await this.readImage(file) : await this.readText(file, options.onFocus);
      if (this.key === key)
        this.turn({ key, file, loaded }, options.onTurn);
      else
        loaded.state?.release();
      spawned.notify();
    });
  }
  toggleMarkdown(file, cx, onFocus) {
    this.mdSource = !this.mdSource;
    updatePanel({ mdSource: this.mdSource });
    const { loaded } = this.page;
    if (this.mdSource && loaded.state === null && loaded.rawText !== null) {
      loaded.state = this.attachEditor(editorState(file.path, loaded.rawText, { softWrap: this.softWrap, languageOverride: "markdown" }), onFocus);
    }
    cx.notify();
  }
  toggleWrap(cx) {
    this.softWrap = !this.softWrap;
    this.page.loaded.state?.set_soft_wrap(this.softWrap);
    cx.notify();
  }
  markdownToggle(t, idPrefix, file, onFocus) {
    return h_flex5().flex_none().items_center().children(["Preview", "Source"].map((label) => {
      const active = this.mdSource === (label === "Source");
      return button(`${idPrefix}-${label}`, label).selected(active).h(26).px(8).rounded_full().items_center().text_size(BODY).font_medium().cursor_pointer().when(active, (row) => row.bg(t.border)).when(!active, (row) => row.text_color(t.muted).hover((s) => s.bg(t.hover))).on_click((_e, cx) => {
        if (!active)
          this.toggleMarkdown(file, cx, onFocus);
      }).child(label);
    }));
  }
  body(t, idPrefix, options) {
    const { key, file, loaded } = this.page;
    if (file === null)
      return options?.empty ? options.empty() : div6().size_full();
    if (loaded.imagePath !== null) {
      return button(`${idPrefix}-image-${key}`, "Open image").size_full().p(12).flex().items_center().justify_center().cursor_pointer().on_click(() => openOverlay4({
        mod: "vibest-image",
        kind: "dialog",
        width: 0.92,
        height: 0.92,
        props: { image: loaded.imagePath, title: fileName(file.path) }
      })).child(image3(loaded.imagePath).max_w_full().max_h_full());
    }
    if (loaded.markdown !== null && !this.mdSource) {
      return markdownView(`${idPrefix}-${key}`, loaded.markdown, t.foreground, terminalFontSize());
    }
    if (loaded.state !== null) {
      return div6().size_full().on_mouse_down("left", (e, clicked) => {
        options?.onPress?.(e, clicked);
        clicked.stop_propagation();
      }).child(Editor.new(loaded.state).font_family(terminalFont() || "JetBrains Mono").text_size(terminalFontSize()).size_full());
    }
    return div6().size_full().px(PANE_TEXT_X).py(PANE_TEXT_Y).text_size(BODY).text_color(t.dim).child(loaded.message);
  }
  view(t, idPrefix, options) {
    return untilTurned(this.body(t, idPrefix, options), this.late);
  }
  render(t, file, edge, onFocus, onPress) {
    const shown = this.page.file ?? file;
    const { loaded } = this.page;
    const isMd = isMarkdown(shown.path) && loaded.rawText !== null;
    const hasEditor = loaded.state !== null && (!isMd || this.mdSource);
    const rel = relativeFilePath(shown, null) ?? fileName(shown.path);
    const name = fileName(shown.path);
    const header = h_flex5().flex_none().h(TOOLBAR_HEIGHT).px(PANEL_INSET).gap(INLINE_GAP_TIGHT).items_center().border_b(1).border_color(t.border).when(edge?.kind === "back", (el) => el.child(backButton(t, "library-back", (cx) => edge.kind === "back" && edge.onBack(cx)))).child(h_flex5().flex_1().min_w(0).px(edge?.kind === "back" ? 0 : CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).items_center().tooltip(rel).child(fileGlyph(t, shown.path)).child(div6().min_w(0).truncate().text_size(BODY).font_medium().text_color(t.foreground).child(name)).when(rel !== name, (el) => el.child(div6().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(rel)))).when(isMd, (el) => el.child(this.markdownToggle(t, "library-doc-md", shown, onFocus))).child(iconButton(t, "library-doc-actions", "ellipsis", "File actions", () => openFileToolbarContextMenu({
      fullPath: shown.path,
      relPath: rel,
      on: shown.on,
      isMarkdown: isMd,
      mdSource: this.mdSource,
      hasEditor,
      softWrap: this.softWrap,
      git: false
    })).tooltip("File actions")).when(edge?.kind === "toggle", (el) => el.child(listToggleButton(t, "library-toggle-list", edge.kind === "toggle" && edge.shown, (cx) => edge.kind === "toggle" && edge.onToggle(cx))));
    return v_flex3().id(`library-doc-page-${shown.path}`).size_full().min_h(0).child(header).child(div6().flex_1().min_h(0).size_full().child(this.view(t, "library-doc", { onPress })));
  }
}

// apps/vibest-herdr-app-layout/src/shared/row-list.ts
import { Scrollbar, v_virtual_list, VirtualListScrollHandle } from "gpui-base";
import { div as div7 } from "gpui-kit";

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
    return div7().id(`${id}-rows`).role("list_box").accessibility_label(label).track_focus(this.handle).tab_index(0).on_key_down((e, cx) => this.onKeyDown(e, activate, cx)).on_mouse_down("left", (e) => {
      this.clicks = e.click_count;
    }).relative().flex_1().min_h(0).child(v_virtual_list(id, rows.length, height, (index) => selection.keyOf(rows[index]), ({ start, end }) => rows.slice(start, end).map((row) => draw(row).map((el) => !selection.takes(row) ? el : isOpen?.(row) ? el.bg(t.selected) : el.when(row === selected, (on) => on.bg(t.hover)).hover((s) => s.bg(t.hover))).role("list_box_option").aria_selected(row === selected).when(row === selected, (el) => el.aria_active_descendant()))).size_full().track_scroll(this.scroll).on_item_click((key, cx) => {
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
import { svg as svg5 } from "gpui-kit";
var statusIcon = (t, status, size = CHROME_ICON) => svg5(icon(`status-${status}`)).size(size).flex_none().text_color(t[issueTone(status)] ?? t.muted);
var paneText = (t, text) => readable("panel-note", text).px(PANEL_INSET).pb(PANEL_INSET).text_size(BODY).text_color(t.muted);
var noProject = (t) => paneText(t, NO_PROJECT);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/library.ts
var HEAD_HEIGHT = 28;
var ROW_HEIGHT2 = 28;
var LEAST_ROWS = 4;
var thumbnails = async (where, recent) => {
  const previews = new Map;
  await Promise.all(recent.map(async (entry) => {
    if (!isMarkdown(entry.path) || entry.size > 1024 * 1024)
      return;
    const text = await readTextFile4(where.directory + "/" + entry.path, { on: where.on }).catch(() => null);
    if (text) {
      const { title, body } = markdownDocument(text);
      previews.set(entry.path, title || cut(body.trim(), 120));
    }
  }));
  return previews;
};
var metadata = (t, size, date) => h_flex6().flex_none().text_size(META).text_color(t.muted).when(size !== null, (el) => el.child(div8().w(76).child(size))).child(div8().w(80).text_right().child(date));

class Library {
  files;
  previews = new Map;
  sort = { column: "name", descending: false };
  listWidth = LIBRARY_SIDE;
  revealedPath = null;
  viewer = new DocViewer;
  list;
  constructor(handle) {
    this.list = new RowList(handle, (entry) => entry.path);
  }
  close() {
    this.viewer.close();
    this.list.close();
  }
  get focused() {
    return this.list.focused || this.viewer.editorFocused;
  }
  follow(directory, on, flipped, openDoc, panelKey, cx, onFocus) {
    this.viewer.follow(directory ? openDoc : null, cx, {
      actionActive: directory !== undefined && openDoc !== null && panelOpen("agents"),
      onFocus
    });
    if (!directory || on === undefined) {
      this.files = undefined;
      this.revealedPath = null;
      return;
    }
    const nextOpenPath = openDoc?.path ?? null;
    if (nextOpenPath !== this.revealedPath) {
      this.revealedPath = nextOpenPath;
      if (openDoc !== null) {
        const rel = relativeFilePath(openDoc, null);
        if (rel && rel.includes("/")) {
          const segments = rel.split("/").slice(0, -1);
          const next = new Set(flipped);
          let changed = false;
          let prefix = "";
          for (const segment of segments) {
            prefix = prefix ? `${prefix}/${segment}` : segment;
            const key = folderKey(prefix);
            if (!next.has(key)) {
              next.add(key);
              changed = true;
            }
          }
          if (changed)
            updatePanel({ flipped: [...next] }, panelKey);
        }
      }
    }
    if (this.files?.where.directory !== directory || this.files.where.on !== on) {
      this.files = new LibraryFiles(exec5, { directory, on }, this.sort);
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
    return button("recent-" + entry.path, "Open recent", entry.path).v_flex().items_stretch().w(168).flex_none().gap(6).cursor_pointer().tooltip(entry.path).on_click((event) => open(entry.path, event.click_count === 2)).child(v_flex4().h(144).p(10).rounded(RADIUS).bg(t.hover).hover((s) => s.bg(t.border)).overflow_hidden().child(v_flex4().size_full().p(10).bg(t.background).rounded(RADIUS).overflow_hidden().text_size(META).text_color(t.muted).when(preview !== undefined, (el) => el.child(preview ?? "")).when(!preview, (el) => el.justify_center().items_center().child(fileBadge(t, name))))).child(div8().truncate().child(name)).child(div8().text_color(t.muted).text_size(META).truncate().child(kind + " · " + modifiedDate(entry.modified)));
  }
  row(t, entry, expanded, withSize) {
    const depth = entry.path.split("/").length - 1;
    return h_flex6().id(folderKey(entry.path)).accessibility_label(controlName(entry.dir ? expanded ? "Collapse" : "Expand" : "Open", entry.path)).w_full().h(ROW_HEIGHT2).flex_none().pl(CONTROL_INSET_X + depth * 16).pr(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().tooltip(entry.path).when(entry.dir, (row) => row.child(iconPlace(chevron(expanded).text_color(t.muted)))).when(!entry.dir, (row) => row.child(fileGlyph(t, entry.path))).child(div8().flex_1().min_w(0).truncate().child(fileName(entry.path))).child(metadata(t, withSize ? entry.dir ? "" : fileSize(entry.size) : null, modifiedDate(entry.modified)));
  }
  listPane(t, label, files, flipped, toggle, small, withSize, openDoc, openFile) {
    const { where } = files;
    const project = { directory: where.directory, label: label ?? "Project" };
    const open = (path, keep) => openFile({ path: where.directory + "/" + path, on: where.on, project }, keep);
    const { rows, recent, message } = files;
    const openRel = openDoc ? relativeFilePath(openDoc, null) : null;
    return v_flex4().id("library").size_full().min_h(0).overflow_y_scroll().px(CARD_INSET_X).pb(CARD_INSET_X).gap(12).text_size(BODY).text_color(t.foreground).when(!small, (el) => el.child(h_flex6().flex_none().pl(CONTROL_INSET_X).items_center().gap(INLINE_GAP).child(div8().flex_1().text_size(META).font_medium().text_color(t.muted).child(recent.length > 0 ? "Recent files" : "")).child(iconButton(t, "library-refresh", "refresh-cw", "Refresh library", (cx) => {
      this.files = undefined;
      cx.notify();
    }).tooltip("Refresh library")))).when(message !== "", (el) => el.child(paneText(t, message))).when(!small && recent.length > 0, (el) => el.child(h_flex6().id("library-recent").w_full().flex_none().gap(INLINE_GAP).overflow_x_scroll().pb(8).children(recent.map((e) => this.card(t, e, open))))).when(rows.length > 0, (el) => el.child(v_flex4().flex_1().min_h(HEAD_HEIGHT + LEAST_ROWS * ROW_HEIGHT2).child(h_flex6().h(HEAD_HEIGHT).flex_none().px(INLINE_GAP).items_center().text_size(META).font_medium().text_color(t.muted).rounded(RADIUS).child(this.heading("name", "Name")).child(metadata(t, withSize ? this.heading("size", "Size") : null, this.heading("modified", "Modified")))).child(this.list.view(t, {
      id: "library-files",
      label: "Project files",
      rows,
      height: ROW_HEIGHT2,
      isOpen: (entry) => !entry.dir && openRel !== null && entry.path === openRel,
      draw: (entry) => this.row(t, entry, flipped.has(folderKey(entry.path)), withSize),
      activate: (entry, cx, doubleClick) => {
        if (entry.dir)
          toggle(folderKey(entry.path), cx);
        else
          open(entry.path, doubleClick);
      }
    }))));
  }
  body(t, label, member, bundle, flipped, toggle, options) {
    if (!member)
      return noProject(t);
    const { openDoc, listShown, width, onFocus, openFile, onPress } = options;
    if (openDoc !== null) {
      if (isNarrowList(width)) {
        return this.viewer.render(t, openDoc, {
          kind: "back",
          onBack: (cx) => {
            listBackPanel("library");
            cx.notify();
          }
        }, onFocus, onPress);
      }
      const detail = this.viewer.render(t, openDoc, {
        kind: "toggle",
        shown: listShown,
        onToggle: (cx) => {
          toggleListPanel("library");
          cx.notify();
        }
      }, onFocus, onPress);
      const withSize = listBounds(width, this.listWidth).size >= WIDE_LIST_ROWS;
      const side = listShown && this.files ? this.listPane(t, label, this.files, flipped, toggle, true, withSize, openDoc, openFile) : listShown ? paneText(t, member.machine === undefined || bundle?.loadFailed ? "Project folder unavailable" : LOADING) : null;
      return besideLayout("library-beside", detail, side, width, this.listWidth, (nextWidth, cx) => {
        this.listWidth = nextWidth;
        cx.notify();
      });
    }
    const files = this.files;
    if (!files)
      return paneText(t, member.machine === undefined || bundle?.loadFailed ? "Project folder unavailable" : LOADING);
    return this.listPane(t, label, files, flipped, toggle, false, true, null, openFile);
  }
}

// packages/a2ui/src/components.ts
var FUNCTIONS = ["formatString", "required", "and", "or", "not"];

// packages/a2ui/src/surface.ts
var isText = (value) => typeof value === "string";
var isList = (value) => Array.isArray(value);
var isData = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isScalar = (value) => value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean";
var FUNCTION_NAMES = new Set(FUNCTIONS);
var isFunction = (name) => FUNCTION_NAMES.has(name);
var isParsed = (item) => item !== null;
var allParsed = (items) => items.every(isParsed) ? items.filter(isParsed) : null;
var PATH_IN_TEXT = /\$\{(\/[^}]*)\}/g;
var NOTHING = { kind: "literal", value: null };
var dynamicOf = (value) => {
  if (value === undefined)
    return NOTHING;
  if (isScalar(value))
    return { kind: "literal", value };
  if (isList(value)) {
    const items = allParsed(value.map(dynamicOf));
    return items === null ? null : { kind: "list", items };
  }
  if (isText(value["@path"]))
    return { kind: "path", path: value["@path"] };
  const name = value["@call"];
  const args = value.args;
  if (!isText(name) || !isFunction(name) || !isData(args))
    return null;
  const parsed = allParsed(Object.entries(args).map(([key, arg]) => {
    const each = dynamicOf(arg);
    return each === null ? null : [key, each];
  }));
  return parsed === null ? null : { kind: "call", name, args: new Map(parsed) };
};
var textOr = (value, fallback) => isText(value) ? value : fallback;
var replyOf = (action) => {
  if (action === undefined)
    return null;
  const event = isData(action) && Object.keys(action).length === 1 ? action.event : undefined;
  return isData(event) && event.name === "reply" && event.userMessage !== undefined ? dynamicOf(event.userMessage) ?? "refused" : "refused";
};
var checkOf = (check) => {
  const condition = isData(check) ? dynamicOf(check.condition) : null;
  return condition === null || !isData(check) ? null : { condition, message: isText(check.message) ? check.message : "" };
};
var checksOf = (raw) => isList(raw["@checks"]) ? allParsed(raw["@checks"].map(checkOf)) : raw["@checks"] === undefined ? [] : null;
var optionOf = (option) => {
  const label = isData(option) && isText(option.value) ? dynamicOf(option.label) : null;
  return label === null || !isData(option) || !isText(option.value) ? null : { label, value: option.value };
};
var componentOf = (raw) => {
  if (!isData(raw) || !isText(raw.id))
    return null;
  const laid = { id: raw.id, grow: raw.weight !== undefined };
  switch (raw.component) {
    case "Column":
    case "Row": {
      const children = isList(raw.children) ? allParsed(raw.children.map((child) => textOr(child, null))) : null;
      return children === null ? null : {
        ...laid,
        type: raw.component,
        children,
        align: textOr(raw.align, null),
        justify: textOr(raw.justify, null)
      };
    }
    case "Card":
      return isText(raw.child) ? { ...laid, type: "Card", child: raw.child } : null;
    case "Divider":
      return { ...laid, type: "Divider" };
    case "Text": {
      const text = dynamicOf(raw.text);
      return text === null ? null : { ...laid, type: "Text", text, caption: raw.variant === "caption" };
    }
    case "Button": {
      const reply = replyOf(raw.action);
      const checks = checksOf(raw);
      return reply === "refused" || checks === null || !isText(raw.child) ? null : { ...laid, type: "Button", child: raw.child, primary: raw.variant === "primary", reply, checks };
    }
    case "TextField": {
      const label = dynamicOf(raw.label);
      const value = dynamicOf(raw.value);
      const placeholder = dynamicOf(raw.placeholder);
      const checks = checksOf(raw);
      return label === null || value === null || placeholder === null || checks === null ? null : { ...laid, type: "TextField", label, value, placeholder, long: raw.variant === "longText", checks };
    }
    case "CheckBox": {
      const label = dynamicOf(raw.label);
      const value = dynamicOf(raw.value);
      const checks = checksOf(raw);
      return label === null || value === null || checks === null ? null : { ...laid, type: "CheckBox", label, value, checks };
    }
    case "ChoicePicker": {
      const label = dynamicOf(raw.label);
      const value = dynamicOf(raw.value);
      const options = isList(raw.options) ? allParsed(raw.options.map(optionOf)) : null;
      const checks = checksOf(raw);
      return label === null || value === null || options === null || checks === null ? null : {
        ...laid,
        type: "ChoicePicker",
        label,
        value,
        many: raw.variant === "multipleSelection",
        chips: raw.displayStyle === "chips",
        options,
        checks
      };
    }
    default:
      return null;
  }
};
var MARKDOWN_IMAGE = "![";
var childIds = (component) => "children" in component ? component.children : "child" in component ? [component.child] : [];
var isTree = (components) => {
  const seen = new Set;
  const visit = (id) => {
    const component = components.get(id);
    if (component === undefined || seen.has(id))
      return false;
    seen.add(id);
    return childIds(component).every(visit);
  };
  return visit("root");
};
var SURFACE_MESSAGE_KEYS = new Set(["version", "createSurface"]);
var surfaceOf = (messages) => {
  const [message, ...rest] = messages;
  if (rest.length > 0 || !isData(message) || !Object.keys(message).every((key) => SURFACE_MESSAGE_KEYS.has(key)))
    return null;
  const surface = message.createSurface;
  const model = isData(surface) ? surface.dataModel ?? {} : null;
  const parts = isData(surface) && isList(surface.components) ? allParsed(surface.components.map(componentOf)) : null;
  if (parts === null || !isData(model))
    return null;
  const data = copyData(model);
  const components = new Map(parts.map((component) => [component.id, component]));
  const drawable = { components, data };
  return components.size === parts.length && isTree(components) && layout2(drawable, data) !== null ? drawable : null;
};
var keysOf = (path) => path.split("/").slice(1).filter((key) => key !== "").map((key) => key.replaceAll("~1", "/").replaceAll("~0", "~"));
var emptyTable = () => Object.create(null);
var tableOf = (value) => isList(value) ? value.map(tableOf) : isData(value) ? copyData(value) : value;
var copyData = (data) => {
  const table = emptyTable();
  for (const [key, each] of Object.entries(data))
    table[key] = tableOf(each);
  return table;
};
var ownAt = (at, key) => !(isData(at) || isList(at)) || !Object.hasOwn(at, key) ? null : (isList(at) ? at[Number(key)] : at[key]) ?? null;
var valueAt = (data, path) => keysOf(path).reduce(ownAt, data);
var setAt = (data, path, value) => {
  const keys = keysOf(path);
  const last = keys.pop();
  if (last === undefined)
    return;
  const parent = keys.reduce((at, key) => {
    const next = ownAt(at, key);
    if (isData(next))
      return next;
    const made = emptyTable();
    at[key] = made;
    return made;
  }, data);
  parent[last] = value;
};
var shown2 = (value) => value === null ? "" : isList(value) ? value.map(shown2).join(", ") : isData(value) ? JSON.stringify(value) : String(value);
var filled = (value) => value !== null && value !== "" && !(isList(value) && value.length === 0);
var resolve = (value, data) => {
  switch (value.kind) {
    case "literal":
      return value.value;
    case "path":
      return valueAt(data, value.path);
    case "list":
      return value.items.map((each) => resolve(each, data));
    case "call":
      return called(value.name, value.args, data);
  }
};
var called = (name, given, data) => {
  const arg = (key) => {
    const each = given.get(key);
    return each === undefined ? null : resolve(each, data);
  };
  const values = arg("values");
  const all = isList(values) ? values : [];
  switch (name) {
    case "formatString":
      return shown2(arg("value")).replace(PATH_IN_TEXT, (_all, path) => shown2(valueAt(data, path)));
    case "required":
      return filled(arg("value"));
    case "and":
      return all.every(Boolean);
    case "or":
      return all.some(Boolean);
    case "not":
      return !arg("value");
  }
};
var unmet = (checks, data) => checks.find((check) => !resolve(check.condition, data))?.message ?? null;
var textOf = (value, data) => shown2(resolve(value, data));
var pathOf = (value) => value.kind === "path" ? value.path : null;
var showsImage = (node) => node.kind === "text" ? node.text.includes(MARKDOWN_IMAGE) : node.kind === "card" ? showsImage(node.child) : node.kind === "column" || node.kind === "row" ? node.children.some(showsImage) : false;
var layout2 = (surface, data) => {
  const draw = (id) => {
    const c = surface.components.get(id);
    if (c === undefined)
      throw new Error(`the surface has no component ${id}`);
    switch (c.type) {
      case "Column":
      case "Row":
        return {
          kind: c.type === "Column" ? "column" : "row",
          grow: c.grow,
          align: c.align,
          justify: c.justify,
          children: c.children.map(draw)
        };
      case "Card":
        return { kind: "card", grow: c.grow, child: draw(c.child) };
      case "Divider":
        return { kind: "divider" };
      case "Text":
        return { kind: "text", id, grow: c.grow, caption: c.caption, text: textOf(c.text, data) };
      case "Button": {
        const child = surface.components.get(c.child);
        return {
          kind: "button",
          id,
          label: child?.type === "Text" ? textOf(child.text, data) : "",
          primary: c.primary,
          blocked: unmet(c.checks, data),
          reply: c.reply === null ? null : textOf(c.reply, data)
        };
      }
      case "TextField":
        return {
          kind: "field",
          id,
          grow: c.grow,
          label: textOf(c.label, data),
          long: c.long,
          value: textOf(c.value, data),
          placeholder: textOf(c.placeholder, data),
          path: pathOf(c.value),
          error: unmet(c.checks, data)
        };
      case "CheckBox":
        return {
          kind: "check",
          id,
          label: textOf(c.label, data),
          on: resolve(c.value, data) === true,
          path: pathOf(c.value),
          error: unmet(c.checks, data)
        };
      case "ChoicePicker": {
        const picked = [resolve(c.value, data)].flat().map(shown2);
        return {
          kind: "choice",
          id,
          grow: c.grow,
          label: textOf(c.label, data),
          many: c.many,
          chips: c.chips,
          path: pathOf(c.value),
          options: c.options.map((option) => ({
            label: textOf(option.label, data),
            value: option.value,
            on: picked.includes(option.value)
          })),
          error: unmet(c.checks, data)
        };
      }
    }
  };
  const root = draw("root");
  return showsImage(root) ? null : root;
};
var buttonsOf = (node) => {
  if (node.kind === "button")
    return [node];
  if (!("children" in node))
    return [];
  const groups = node.children.map(buttonsOf);
  return groups.every((group) => group.length > 0) ? groups.flat() : [];
};
var splitAnswer = (tree) => {
  if (tree.kind === "card") {
    const { body, dock } = splitAnswer(tree.child);
    return { body: { ...tree, child: body }, dock };
  }
  if (tree.kind !== "column")
    return { body: tree, dock: null };
  const children = [...tree.children];
  const captions = [];
  const buttons = [];
  while (children.length) {
    const last = children.at(-1);
    if (last.kind === "text" && last.caption)
      captions.unshift(last);
    else {
      const group = buttonsOf(last);
      if (!group.length)
        break;
      buttons.unshift(...group);
    }
    children.pop();
  }
  if (!buttons.length)
    return { body: tree, dock: null };
  const field = children.at(-1);
  if (field?.kind === "field")
    children.pop();
  if (children.at(-1)?.kind === "divider")
    children.pop();
  const row = { kind: "row", grow: false, align: "center", justify: "end", children: buttons };
  return {
    body: { ...tree, children: [...children, ...captions] },
    dock: {
      kind: "column",
      grow: false,
      align: null,
      justify: null,
      children: field?.kind === "field" ? [{ ...field, grow: false }, row] : [row]
    }
  };
};
var hasForm = (state, tree) => state === "loading" || tree !== null;
var fieldsOf = (node) => node === null ? [] : node.kind === "field" ? [node] : node.kind === "card" ? fieldsOf(node.child) : node.kind === "column" || node.kind === "row" ? node.children.flatMap(fieldsOf) : [];
var chosen = (choice, value) => {
  const on = choice.options.filter((option) => option.on).map((option) => option.value);
  return !choice.many ? [value] : on.includes(value) ? on.filter((each) => each !== value) : [...on, value];
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/overview-attention.ts
import { h_flex as h_flex11, v_flex as v_flex10 } from "gpui-base";
import { div as div13, svg as svg6 } from "gpui-kit";
import { checking as checking5, notify as notify4, panes as panes3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/agent-questions.ts
import { h_flex as h_flex9, Scrollbar as Scrollbar2, v_flex as v_flex7 } from "gpui-base";
import { div as div10 } from "gpui-kit";
import { checking as checking4, window as window5 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/attention-card.ts
import { h_flex as h_flex8, v_flex as v_flex6 } from "gpui-base";
import { div as div9 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/attention-selection.ts
var askKey = (item) => {
  if ("attentionId" in item)
    return `${item.environmentId}:${item.attentionId}`;
  const session = "agent" in item ? item.agent.session : item;
  return `${sessionKey(session)}:${item.requestId ?? ""}`;
};
var chosenOf = (items, selected) => {
  if (selected === null)
    return null;
  const wasUnread = selected.endsWith(":");
  return items.find((item) => askKey(item) === selected) ?? items.find((item) => wasUnread && askKey(item).startsWith(selected)) ?? null;
};
var showAttentionIssue = (group, { environmentId, projectId, issueId }, lastShown, show) => {
  if (issueId === null)
    return;
  const running = group.tops.filter(({ address, session }) => address !== null && session.environmentId === environmentId && session.projectId === projectId);
  const top = running.find((s) => lastShown !== null && sameSession(s.session, lastShown)) ?? mainSession(running);
  if (top)
    show.conversation(group, top);
  else
    show.home(group, environmentId);
  show.issue(issueId, `${environmentId}:${projectId}`);
};
var asksForm = (item) => item.ui?.type === "a2ui" && item.sessionId !== null;
var answerFor = (group, item, disconnected) => {
  const context = group?.sessions.find(({ session }) => session.environmentId === item.environmentId && session.sessionId === item.sessionId)?.session ?? null;
  const target = group === null || item.sessionId === null ? null : attentionTarget(group, item);
  return {
    context,
    canAnswer: !disconnected && item.sessionId !== null,
    target: !disconnected && target?.session ? target : null
  };
};

// apps/vibest-herdr-app-layout/src/shared/selectable-text.ts
import { h_flex as h_flex7, TextView as TextView2, v_flex as v_flex5 } from "gpui-base";

// apps/vibest-herdr-app-layout/src/shared/markdown-text.ts
var FENCE = "(`{3,}(?=[^`\\n]*$)|~{3,}).*\\n";
var BLOCKS = new RegExp("^" + FENCE + "((?:.*\\n)*?) {0,3}\\1[`~]*[ \\t]*$|^[ \\t>*+\\-\\d.)]+" + FENCE + "(?:.*\\n)*?[ \\t>]*\\3[`~]*[ \\t]*$", "gm");
var codeBlocks = (markdown) => [...markdown.replaceAll(`\r
`, `
`).matchAll(BLOCKS)].flatMap(([, , code]) => code?.trim() ? [code.slice(0, -1)] : []);
var plainSource = (text) => {
  const lines = text.replace(/\r\n?/g, `
`).replace(/^\n+|\n+$/g, "");
  const kept = (space) => space.replaceAll(" ", "&#32;").replaceAll("\t", "&#9;");
  return lines.replace(/[!-/:-@[-`{-~]/g, "\\$&").replace(/^[ \t]+|[ \t]+$/gm, kept).replaceAll(`
`, "\\\n");
};

// apps/vibest-herdr-app-layout/src/shared/selectable-text.ts
class ShownBodies {
  bodies = new Map;
  item = "";
  copied = null;
  blocks(item, id, text) {
    if (this.item !== item) {
      this.item = item;
      this.copied = null;
      this.bodies.clear();
    }
    const known = this.bodies.get(id);
    if (known?.text === text)
      return known.blocks;
    const blocks = codeBlocks(text);
    this.bodies.set(id, { text, blocks });
    return blocks;
  }
}
var view = (id, source) => TextView2.markdown(id, source).raw_html(false).selectable(true).on_link_click((url, cx) => cx.open_url(url));
var plain = (id, text) => view(id, plainSource(text));
var markdown = (t, shown, item, id, text) => {
  const blocks = shown.blocks(item, id, text);
  if (blocks.length === 0)
    return view(id, text);
  return v_flex5().gap(INLINE_GAP).child(view(id, text)).child(h_flex7().flex_wrap().gap(INLINE_GAP).children(blocks.map((code, i) => {
    const name = blocks.length === 1 ? "Copy code" : `Copy code ${i + 1}`;
    return actionPill(t, `${id}-copy-${i}`, name, shown.copied === code ? "✓ Copied" : name, false, false, (cx) => {
      cx.write_to_clipboard(code);
      shown.copied = code;
      cx.notify();
    });
  })));
};

// apps/vibest-herdr-app-layout/src/shared/attention-card.ts
var UI_GAP = 8;
var UI_INSET = 12;
var MARK2 = 16;
var FIELD_HEIGHT = 32;
var LONG_FIELD_HEIGHT = 112;
var fieldsAtFirst = (surface) => fieldsOf(layout2(surface, surface.data));
var mountUi = (surface) => ({
  state: "drawn",
  surface,
  data: copyData(surface.data),
  words: new Map(fieldsAtFirst(surface).map(({ id, value }) => [id, value])),
  missed: null
});
var filledIn = (shown) => shown?.state === "drawn" && (JSON.stringify(shown.data) !== JSON.stringify(shown.surface.data) || fieldsAtFirst(shown.surface).some(({ id, value }) => shown.words.get(id) !== value));
var mark = (t, round, on) => h_flex8().size(MARK2).flex_none().items_center().justify_center().rounded(round ? MARK2 / 2 : RADIUS_SMALL).border(1).border_color(on ? t.accent : t.input).bg(on ? t.accent : t.background).text_size(META).text_color(t.accent_foreground).child(on ? round ? "•" : "✓" : "");
var pressable = (el, disabled, onPress) => el.on_mouse_down("left", (_e, cx) => cx.stop_propagation()).when(!disabled, (it) => it.cursor_pointer().on_click((_e, cx) => {
  cx.stop_propagation();
  onPress(cx);
}));
var drawnUi = (t, item, shown, tree, ui) => {
  const disabled = ui.sending || ui.closed;
  const at = (id) => `att-${item.attentionId}-${id}`;
  const quiet = (id, text) => div9().text_size(BODY).text_color(t.muted).child(plain(at(id), text));
  const label = (id, text) => div9().text_size(BODY).font_medium().text_color(t.foreground).child(plain(at(id), text));
  const fieldError = (id, text) => div9().w_full().whitespace_normal().text_size(META).line_height(META_LINE).text_color(t.ansi1).child(plain(at(id), text));
  const grown = (el, grow) => el.when(grow, (it) => it.flex_1().min_w(0));
  const put = (path, value, cx) => {
    if (path !== null)
      setAt(shown.data, path, value);
    cx.notify();
  };
  const node = (d) => {
    switch (d.kind) {
      case "column":
      case "row":
        return grown(d.kind === "column" ? v_flex6() : h_flex8().flex_wrap(), d.grow).gap(UI_GAP).when(d.align === "start", (it) => it.items_start()).when(d.align === "center", (it) => it.items_center()).when(d.align === "end", (it) => it.items_end()).when(d.justify === "center", (it) => it.justify_center()).when(d.justify === "end", (it) => it.justify_end()).when(d.justify === "spaceBetween", (it) => it.justify_between()).children(d.children.map(node));
      case "card":
        return grown(v_flex6(), d.grow).p(UI_INSET).rounded(RADIUS).border(1).border_color(t.border).bg(t.background).child(node(d.child));
      case "divider":
        return div9().h(1).flex_none().bg(t.border);
      case "text":
        return d.caption ? grown(quiet(d.id, d.text), d.grow) : grown(div9(), d.grow).text_size(BODY).text_color(t.foreground).child(markdown(t, ui.bodies, item.attentionId, at(d.id), d.text));
      case "button": {
        if (ui.away)
          return div9();
        const reply = d.reply;
        const missed = !ui.closed && d.blocked !== null && shown.missed === d.id;
        return h_flex8().gap(INLINE_GAP).items_center().child(actionPill(t, at(d.id), d.label, d.label, d.primary, reply === null || disabled, (cx) => {
          if (d.blocked === null)
            ui.answer(reply, cx);
          else {
            shown.missed = d.id;
            cx.notify();
          }
        })).when(missed, (it) => it.child(quiet(d.id + "-missed", d.blocked || "Complete the form first.").text_color(t.blocked).flex_initial().min_w(0)));
      }
      case "field": {
        const words = shown.words.get(d.id) ?? "";
        const input = ui.closed ? null : ui.inputs.element(askKey(item), {
          id: at(d.id),
          long: d.long,
          words,
          placeholder: d.placeholder,
          write: (next) => {
            shown.words.set(d.id, next);
            if (d.path !== null)
              setAt(shown.data, d.path, next);
          }
        });
        const frame = div9().px(CONTROL_INSET_X).rounded(RADIUS).border(1).border_color(t.input).bg(t.background).text_size(BODY).text_color(t.foreground).when(!ui.closed, (el) => el.on_mouse_down("left", (_e, cx) => cx.stop_propagation()));
        return grown(v_flex6(), d.grow).gap(INLINE_GAP_TIGHT).when(d.label !== "", (it) => it.child(label(d.id + "-label", d.label))).child(ui.closed ? frame.py(INLINE_GAP).min_h(FIELD_HEIGHT).max_h(LONG_FIELD_HEIGHT).id(at(d.id)).overflow_y_scroll().child(plain(at(d.id + "-draft"), words)) : d.long ? frame.py(INLINE_GAP).h(LONG_FIELD_HEIGHT).when(input !== null, (el) => el.child(input.size_full().disabled(disabled))) : frame.h(FIELD_HEIGHT).flex().items_center().when(input !== null, (el) => el.child(input.h_full().disabled(disabled)))).when(d.error !== null && d.error !== "", (it) => it.child(fieldError(d.id + "-error", d.error)));
      }
      case "check":
        return v_flex6().gap(INLINE_GAP_TIGHT).child(pressable(h_flex8().id(at(d.id)).gap(UI_GAP).items_start(), disabled, (cx) => put(d.path, !d.on, cx)).child(mark(t, false, d.on).mt(2)).child(div9().flex_1().min_w(0).whitespace_normal().text_size(BODY).line_height(BODY_LINE).child(d.label))).when(d.error !== null && d.error !== "", (it) => it.child(fieldError(d.id + "-error", d.error)));
      case "choice": {
        const option = (each, i) => d.chips ? actionPill(t, at(`${d.id}-${i}`), each.label, each.label, each.on, disabled, (cx) => put(d.path, chosen(d, each.value), cx)) : pressable(h_flex8().id(at(`${d.id}-${i}`)).gap(UI_GAP).items_start(), disabled, (cx) => put(d.path, chosen(d, each.value), cx)).child(mark(t, !d.many, each.on).mt(2)).child(div9().flex_1().min_w(0).whitespace_normal().text_size(BODY).line_height(BODY_LINE).child(each.label));
        return grown(v_flex6(), d.grow).gap(UI_GAP).when(d.label !== "", (it) => it.child(label(d.id + "-label", d.label))).child((d.chips ? h_flex8().flex_wrap() : v_flex6()).gap(UI_GAP).children(d.options.map(option))).when(d.error !== null && d.error !== "", (it) => it.child(fieldError(d.id + "-error", d.error)));
      }
    }
  };
  const { body, dock } = splitAnswer(tree);
  const awayFields = dock !== null && ui.away && dock.kind === "column" ? dock.children.filter((child) => child.kind === "field") : null;
  const drawnDock = dock === null ? null : dock.kind === "column" && awayFields !== null ? awayFields.length === 0 ? null : node({ ...dock, children: awayFields }) : node(dock);
  return { body: node(body), dock: drawnDock };
};

// apps/vibest-herdr-app-layout/src/shared/question-answer.ts
var INSTEAD = "What should it do instead?";
var planOf = (request) => {
  if (!("fields" in request) || request.metadata.kind !== "plan")
    return null;
  const choice = request.fields.find((field) => !field.when?.length);
  const feedback = request.fields.find((field) => field.when?.some((test) => test.key === choice?.key && test.op === "eq"));
  return { choice, feedback };
};
var fieldsOfRequest = (request) => {
  if (!("fields" in request))
    return [{ key: "message", type: "string", placeholder: INSTEAD }];
  const plan = planOf(request);
  if (!plan)
    return request.fields;
  return plan.feedback ? [{ key: plan.feedback.key, type: "string", placeholder: "Or say what to change" }] : [];
};
var takesWords = (field) => !field.options || field.custom === true;
var offers = (request) => {
  if ("fields" in request)
    return [];
  return [
    { decision: "once", label: "Yes" },
    { decision: "reject", label: "No" },
    ...request.always ? [{ decision: "always", label: request.always }] : []
  ];
};

class QuestionAnswer {
  ref;
  request;
  choices = new Map;
  words = new Map;
  status = "open";
  error = "";
  constructor(ref, request) {
    this.ref = ref;
    this.request = request;
    for (const field of fieldsOfRequest(request)) {
      if (field.default === undefined)
        continue;
      if (field.type === "string" && !field.options)
        this.words.set(field.key, field.default);
      else
        this.choices.set(field.key, [field.default].flat());
    }
  }
  get planButtons() {
    const plan = planOf(this.request);
    if (!plan)
      return null;
    const { choice, feedback } = plan;
    const words = feedback && this.words.get(feedback.key)?.trim();
    return (choice?.options ?? []).map(({ value, label }) => {
      const answer = { [choice.key]: value };
      if (words && feedback.when.some((test) => test.key === choice.key && test.op === "eq" && test.value === value))
        answer[feedback.key] = words;
      return { value, label, answer };
    });
  }
  get filled() {
    return this.status !== "sent" && (this.status === "sending" || fieldsOfRequest(this.request).some((field) => {
      const words = this.words.get(field.key) ?? "";
      if (!field.options)
        return words !== (field.default ?? "");
      const initial = field.default === undefined ? [] : [field.default].flat();
      return words !== "" || JSON.stringify(this.choices.get(field.key) ?? []) !== JSON.stringify(initial);
    }));
  }
  choose(field, value) {
    const on = this.choices.get(field.key) ?? [];
    const next = field.type === "string" ? [value] : on.includes(value) ? on.filter((each) => each !== value) : [...on, value];
    this.choices.set(field.key, next);
    if (field.type === "string")
      this.words.delete(field.key);
  }
  write(field, words) {
    this.words.set(field.key, words);
    if (field.type === "string" && words.trim())
      this.choices.delete(field.key);
  }
  get form() {
    const answer = Object.create(null);
    const fields = [];
    let missing = false;
    for (const field of fieldsOfRequest(this.request)) {
      const { key, when = [] } = field;
      if (!when.every((test) => answer[test.key] === test.value === (test.op === "eq")))
        continue;
      if (!field.hidden)
        fields.push(field);
      const words = this.words.get(key)?.trim();
      const selected = this.choices.get(key) ?? [];
      const values = words ? [...selected, words] : selected;
      if (values.length)
        answer[key] = field.type === "multiselect" ? values : values[0];
      else if (field.required)
        missing = true;
    }
    return { answer, fields, missing };
  }
  decision(decision) {
    const message = this.words.get("message")?.trim();
    return decision === "reject" && message ? { decision, message } : { decision };
  }
  async send(payload, reply) {
    if (this.status !== "open")
      return;
    this.status = "sending";
    this.error = "";
    try {
      await reply(this.ref, payload);
      this.status = "sent";
    } catch (cause) {
      const tag = cause instanceof VibestdError ? cause.tag : "";
      if (tag === "PermissionNotFound" || tag === "FormNotFound" || tag === "SessionNotFound") {
        this.status = "closed";
        return;
      }
      this.status = "open";
      this.error = tag === "InvalidFormAnswer" ? "Check your answer. This question may need words." : "Couldn't confirm your answer. Check the session.";
    }
  }
}

// apps/vibest-herdr-app-layout/src/shared/agent-questions.ts
class AgentQuestions {
  redraw;
  drafts = new Map;
  reads = new Map;
  constructor(redraw) {
    this.redraw = redraw;
  }
  status(state, session) {
    if (state.note || isDisconnected(state, session.environmentId))
      return "failed";
    return this.reads.get(sessionKey(session))?.status ?? "ready";
  }
  retry(session) {
    for (const [key, read] of this.reads) {
      if (read.status === "failed" && (!session || sessionKey(session) === key))
        read.revision = -1;
    }
  }
  rows(state, data, cx, shown) {
    const asking = waitingAgents(state, []).filter(isAsking);
    const live = new Set(asking.map(({ session }) => sessionKey(session)));
    for (const [key, read] of this.reads) {
      if (state.note || isDisconnected(state, read.environmentId))
        read.revision = -1;
      else if (!live.has(key))
        this.reads.delete(key);
    }
    if (!checking4() && window5()?.visible && !state.note) {
      for (const { session } of asking) {
        if (!shown(session))
          continue;
        const key = sessionKey(session);
        const previous = this.reads.get(key);
        if (previous?.revision === data.revision)
          continue;
        const read = {
          environmentId: session.environmentId,
          revision: data.revision,
          status: "loading",
          requests: previous?.requests ?? []
        };
        this.reads.set(key, read);
        const reading = async () => {
          const { status, requests, refs } = await readRequests(session, sessionRequests, read.requests);
          if (this.reads.get(key) !== read)
            return;
          read.status = status;
          read.requests = refs;
          requests?.forEach((request, index) => {
            const ref = refs[index];
            const id = askKey(ref);
            if (!this.drafts.has(id))
              this.drafts.set(id, new QuestionAnswer(ref, request));
          });
          this.redraw();
        };
        cx.spawn(reading, { owner: null });
      }
    }
    const requests = [...this.reads.values()].flatMap((read) => read.requests);
    return waiting(state, data.attention, requests, (ref) => this.drafts.get(askKey(ref))?.request);
  }
}
var agentBodyParts = (t, options) => {
  const { group, item, draft, isClosed, status, isBeside, inline, bodies, inputs, answer } = options;
  const { agent, facts } = item;
  const { session } = agent;
  const key = askKey(item);
  const request = draft?.request;
  const form = request && "fields" in request ? request : null;
  const more = form ? form.description : item.more;
  const closed = isClosed || draft?.status === "closed";
  const disabled = closed || status !== "ready" || draft?.status !== "open";
  const text = (value) => div10().whitespace_normal().text_size(BODY).line_height(BODY_LINE).text_color(t.foreground).child(value);
  const quiet = (value) => div10().whitespace_normal().text_size(BODY).text_color(t.muted).child(value);
  const explain = (value) => div10().whitespace_normal().text_size(META).line_height(META_LINE).text_color(t.muted).child(value);
  const fieldsCol = v_flex7().flex_none().gap(SECTION_GAP).when(!!more, (el) => el.child(div10().text_size(BODY).text_color(t.foreground).child(markdown(t, bodies, key, "attention-asked-" + key, more)))).children(facts.map((fact, i) => explain(plain(`attention-fact-${key}-${i}`, fact))));
  const dock = v_flex7().flex_none().gap(INLINE_GAP);
  const actions = h_flex9().flex_wrap().gap(INLINE_GAP).items_center();
  if (draft) {
    const send = (payload, cx) => answer(draft, payload, cx);
    const { answer: reply, fields, missing } = draft.form;
    for (const field of fields) {
      const id = `${key}-${field.key}`;
      const section = v_flex7().gap(INLINE_GAP);
      if (field.title) {
        const heading = plain(`${id}-title`, field.title);
        section.child(field.description ? explain(heading).font_medium() : text(heading).font_medium());
      }
      if (field.description)
        section.child(text(plain(`${id}-description`, field.description)).font_medium());
      for (const [i, option] of (field.options ?? []).entries()) {
        const on = draft.choices.get(field.key)?.includes(option.value) ?? false;
        const single = field.type === "string";
        section.child(button(`${id}-${i}`, option.label).role(single ? "radio_button" : "check_box").checked(on).disabled(disabled).items_start().gap(INLINE_GAP).when(!disabled, (el) => el.cursor_pointer().on_click((_, cx) => {
          draft.choose(field, option.value);
          cx.notify();
        })).child(mark(t, single, on).mt(2)).child(v_flex7().flex_1().min_w(0).gap(2).child(text(option.label)).when(!!option.description, (el) => el.child(explain(option.description)))));
      }
      if (takesWords(field)) {
        const words = draft.words.get(field.key);
        const frame = div10().rounded(RADIUS).border(1).border_color(t.input).bg(t.background).p(CONTROL_INSET_X).text_size(BODY).text_color(t.foreground);
        if (closed) {
          if (words)
            section.child(frame.child(plain(`${id}-draft`, words)));
        } else {
          const input = inputs.element(key, {
            id,
            long: true,
            words: words ?? "",
            placeholder: field.type === "string" && field.placeholder || (field.options ? "Other…" : field.key === "message" ? INSTEAD : "Your answer"),
            write: (next) => draft.write(field, next)
          });
          section.child(frame.h(64).when(input !== null, (el) => el.child(input.size_full().disabled(disabled))));
        }
      }
      fieldsCol.child(section);
    }
    if (closed)
      dock.child(quiet("Closed elsewhere. Your answer was not sent.").text_color(t.blocked));
    else {
      if (draft.error)
        dock.child(quiet(plain(`${key}-error`, draft.error)).text_color(t.blocked));
      const plan = draft.planButtons;
      if (plan) {
        for (const { value, label, answer: replyAnswer } of plan)
          actions.child(actionPill(t, `${key}-${value}`, label, label, false, disabled, (cx) => send({ answer: replyAnswer }, cx)));
      } else if (form) {
        if (missing)
          dock.child(quiet("Complete the required fields to answer."));
        actions.child(actionPill(t, `${key}-answer`, "Answer", "Answer", true, disabled || missing || !Object.keys(reply).length, (cx) => send({ answer: reply }, cx)));
      } else {
        for (const { decision, label } of offers(request)) {
          const decide = (cx) => send(draft.decision(decision), cx);
          if (decision === "always") {
            actions.child(button(`${key}-${decision}`, label).disabled(disabled).min_w(0).px(CONTROL_INSET_X).py(4).rounded(RADIUS).border(1).border_color(t.border).bg(t.background).text_size(BODY).font_medium().text_color(disabled ? t.dim : t.foreground).when(!disabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_, cx) => decide(cx))).child(div10().min_w(0).child(label)));
          } else
            actions.child(actionPill(t, `${key}-${decision}`, label, label, decision === "once", disabled, decide));
        }
      }
    }
  } else if (status === "ready")
    dock.child(quiet(isAsking(agent) ? "Answer in the session." : "Go on in the session."));
  if (status === "failed")
    dock.child(quiet(plain(`${key}-unread`, "Cannot read this request now. Reopen it to try again.")).text_color(t.blocked));
  else if (status === "loading")
    dock.child(quiet("Reading the request…"));
  if (!isBeside && (!inline || !draft))
    actions.child(actionPill(t, "attention-answer-open-" + key, "Open session", "Open session", false, !group || !agent.address, (cx) => openSessionOrStart(group, { session: agent, environmentId: session.environmentId, fresh: false }, cx)));
  return { fieldsCol, dock: dock.child(actions), form };
};
var agentInlineBody = (t, options) => {
  const { fieldsCol, dock } = agentBodyParts(t, { ...options, inline: true });
  return v_flex7().w_full().gap(12).child(fieldsCol).child(dock);
};

// apps/vibest-herdr-app-layout/src/shared/ask-detail.ts
import { h_flex as h_flex10, v_flex as v_flex9 } from "gpui-base";
import { div as div12 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/part.ts
import { v_flex as v_flex8 } from "gpui-base";
import { div as div11 } from "gpui-kit";
var part = (t, label, body) => v_flex8().gap(INLINE_GAP).child(div11().text_size(META).font_medium().text_color(t.muted).child(label)).child(body);

// apps/vibest-herdr-app-layout/src/shared/ask-detail.ts
var dismissOrResolveButton = (t, item, onPress) => {
  const dismiss = asksForm(item);
  const verb = dismiss ? "Dismiss" : "Resolve";
  return iconButton(t, `attention-resolve-${item.attentionId}`, dismiss ? "x" : "check", controlName(verb, item.summary), onPress).tooltip(verb);
};
var askInlineBody = (t, state, view) => {
  const { group, item, closed, context, target, shown, sending, isBeside } = view;
  const machine = environmentName(environmentPlace(state, item.environmentId));
  const disconnected = isDisconnected(state, item.environmentId);
  const key = askKey(item);
  const tree = shown?.state === "drawn" ? layout2(shown.surface, shown.data) : null;
  const withForm = hasForm(shown?.state ?? null, tree);
  const away = disconnected ? `${cannotWatch(state.note) ? state.note : `${machine} is disconnected`}. Answer when it is back.` : null;
  const taskProse = !withForm && context?.task ? part(t, "Working on", div12().text_size(BODY).text_color(t.foreground).child(markdown(t, view.bodies, item.attentionId, `attention-task-${item.attentionId}`, context.task))) : null;
  const parts = shown?.state === "drawn" && tree ? drawnUi(t, item, shown, tree, {
    sending,
    closed,
    away: !closed && disconnected,
    bodies: view.bodies,
    inputs: view.inputs,
    answer: (message, cx) => view.send(message, cx)
  }) : null;
  const openSession = group === null || !target?.session || isBeside || parts !== null ? null : actionPill(t, `attention-answer-open-${item.attentionId}`, controlName("Open session for", item.summary), "Open session", false, false, (cx) => openSessionOrStart(group, target, cx));
  const fallback = away === null && shown?.state === "failed" ? h_flex10().gap(INLINE_GAP).items_center().child(div12().flex_1().min_w(0).text_size(BODY).text_color(t.ansi1).child(plain("attention-failed-" + key, "Couldn't load the form: " + shown.why))).child(actionPill(t, "attention-retry", "Try again", "Try again", false, false, (cx) => view.retry(cx))) : away === null && shown?.state === "loading" ? div12().text_size(BODY).text_color(t.muted).child("Loading the form…") : h_flex10().flex_wrap().gap(INLINE_GAP).items_center().justify_between().child(div12().flex_1().min_w(0).whitespace_normal().text_size(BODY).text_color(t.muted).child(away ?? (item.sessionId === null ? "No session asked this, so there is no one to answer. Resolve it when it is done." : "No form for this one. Answer in the session, in your own words."))).when(openSession !== null, (el) => el.child(openSession));
  return v_flex9().w_full().gap(12).when(taskProse !== null, (el) => el.child(taskProse)).child(parts ? parts.body : fallback).when(closed, (el) => el.child(div12().flex_none().text_size(BODY).text_color(t.blocked).child("Closed elsewhere. Your answer was not sent."))).when(!closed && parts !== null && away !== null, (el) => el.child(div12().flex_none().text_size(BODY).text_color(t.blocked).child(away))).when(!!parts?.dock, (el) => el.child(v_flex9().flex_none().child(parts.dock)));
};

// apps/vibest-herdr-app-layout/src/shared/inputs.ts
import { Input, InputState as InputState2, Textarea, TextareaState } from "gpui-base";
var stateOf = ({ field }) => "area" in field ? field.area : field.input;

class Inputs {
  cx;
  focused;
  item = "";
  mounted = new Map;
  constructor(cx, focused) {
    this.cx = cx;
    this.focused = focused;
  }
  element(item, field) {
    if (item !== this.item) {
      this.release();
      this.item = item;
    }
    const known = this.mounted.get(field.id);
    if (known === undefined)
      this.mount(field);
    if (!known)
      return null;
    known.write = field.write;
    if (known.last !== field.words) {
      known.last = field.words;
      this.cx.spawn(async (task) => {
        await task.sleep(0);
        if (this.mounted.get(field.id) === known)
          stateOf(known).set_value(known.last);
      });
    }
    return "area" in known.field ? Textarea.new(known.field.area) : Input.new(known.field.input);
  }
  mount({ id, long, words, placeholder, write }) {
    this.mounted.set(id, null);
    this.cx.spawn(async (task) => {
      await task.sleep(0);
      if (this.mounted.get(id) !== null)
        return;
      const options = { value: words, placeholder };
      const mounted = {
        field: long ? { area: TextareaState.new(options) } : { input: InputState2.new(options) },
        last: words,
        write
      };
      const state = stateOf(mounted);
      state.on("change", (_e, cx) => {
        mounted.last = state.value();
        mounted.write(mounted.last);
        cx.notify();
      });
      state.on("focus", () => this.focused(true));
      state.on("blur", () => this.focused(false));
      this.mounted.set(id, mounted);
      task.notify();
    });
  }
  release() {
    if (this.mounted.size > 0)
      this.focused(false);
    for (const known of this.mounted.values())
      if (known)
        stateOf(known).release();
    this.mounted.clear();
  }
}

// apps/vibest-herdr-app-layout/src/shared/kept-drafts.ts
class KeptDrafts {
  filled;
  open = new Set;
  last = new Map;
  constructor(filled) {
    this.filled = filled;
  }
  unlisted(items) {
    this.open = new Set(items.map(askKey));
    for (const item of items)
      this.last.set(askKey(item), item);
    for (const key of this.last.keys()) {
      if (!this.open.has(key) && !this.filled(key))
        this.last.delete(key);
    }
    return [...this.last].flatMap(([key, item]) => this.open.has(key) ? [] : [item]);
  }
  has(key) {
    return this.last.has(key);
  }
  forget(key) {
    if (!this.open.has(key))
      this.last.delete(key);
  }
}

// apps/vibest-herdr-app-layout/src/shared/keyed-lookup.ts
class KeyedLookup {
  entries = new Map;
  peek(key) {
    return this.entries.get(key);
  }
  read(key, start) {
    const known = this.entries.get(key);
    if (known !== undefined)
      return known;
    const pending = { loading: true, value: null };
    this.entries.set(key, pending);
    start((value) => {
      if (this.entries.get(key) !== pending)
        return;
      this.entries.set(key, { loading: false, value });
    });
    return pending;
  }
}

// apps/vibest-herdr-app-layout/src/shared/shared-asks.ts
class SharedAsks {
  uis = new Map;
  busy = new Set;
  questions = new AgentQuestions(() => this.redraw());
  issues = new KeyedLookup;
  askers = new KeyedLookup;
  drafts = new KeptDrafts((key) => this.filled(key));
  waiters = [];
  changed() {
    return new Promise((resolve) => this.waiters.push(resolve));
  }
  redraw() {
    const { waiters } = this;
    this.waiters = [];
    for (const wake of waiters)
      wake();
  }
  filled(key) {
    return Boolean(this.questions.drafts.get(key)?.filled) || filledIn(this.uis.get(key));
  }
  sending(key) {
    return this.busy.has(key) || this.questions.drafts.get(key)?.status === "sending";
  }
  isClosed(state, item) {
    const key = askKey(item);
    if (this.sending(key))
      return false;
    if ("agent" in item)
      return this.questions.drafts.get(key)?.status === "closed" || this.questions.status(state, item.agent.session) === "ready";
    return !state.note && !isDisconnected(state, item.environmentId);
  }
  unlisted(open) {
    const unlisted = this.drafts.unlisted(open);
    for (const drafts of [this.questions.drafts, this.uis]) {
      for (const key of drafts.keys())
        if (!this.drafts.has(key))
          drafts.delete(key);
    }
    return unlisted;
  }
  forget(key) {
    this.drafts.forget(key);
  }
}
var asks = new SharedAsks;

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/overview-attention-state.ts
class OverviewAttentionState {
  openByProject = new Map;
  seenClosed = null;
  scrollGoal = null;
  openKey(projectKey) {
    return this.openByProject.get(projectKey) ?? null;
  }
  toggle(projectKey, key) {
    const current = this.openKey(projectKey);
    if (current === key) {
      this.openByProject.set(projectKey, null);
      this.scrollGoal = null;
      return this.takeSeenClosed(null);
    }
    this.openByProject.set(projectKey, key);
    this.scrollGoal = { kind: "item", key, waitingForForm: false };
    return this.takeSeenClosed(null);
  }
  requestSection() {
    this.scrollGoal = { kind: "section" };
  }
  answered(projectKey, key) {
    if (this.openKey(projectKey) === key)
      this.openByProject.set(projectKey, null);
    if (this.scrollGoal?.kind === "item" && this.scrollGoal.key === key)
      this.scrollGoal = null;
  }
  leave() {
    this.scrollGoal = null;
    return this.takeSeenClosed(null);
  }
  syncVisible(projectKey, items, isClosed) {
    const current = this.openKey(projectKey);
    const chosen = chosenOf(items, current);
    const nextKey = chosen ? askKey(chosen) : null;
    if (nextKey !== current)
      this.openByProject.set(projectKey, nextKey);
    const closedKey = chosen && isClosed(chosen) ? nextKey : null;
    const forgotten = this.takeSeenClosed(closedKey);
    return { openKey: nextKey, forgotten };
  }
  takeScrollIndex(headingIndex, cardIndexes, isFormLoading) {
    const goal = this.scrollGoal;
    if (goal === null)
      return null;
    if (goal.kind === "section") {
      if (headingIndex === null)
        return null;
      this.scrollGoal = null;
      return headingIndex;
    }
    const index = cardIndexes.get(goal.key);
    if (index === undefined)
      return null;
    const loading = isFormLoading(goal.key);
    if (loading) {
      if (goal.waitingForForm)
        return null;
      this.scrollGoal = { kind: "item", key: goal.key, waitingForForm: true };
      return index;
    }
    this.scrollGoal = null;
    return index;
  }
  takeSeenClosed(nextClosed) {
    const previous = this.seenClosed;
    this.seenClosed = nextClosed;
    return previous !== null && previous !== nextClosed ? previous : null;
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/overview-attention.ts
var LIST_TITLE_MAX = 40;
var hubData = () => {
  const stored = viewState.hub.get();
  return stored === null ? null : { ...stored, revision: stored.revision ?? 0, attention: viewState.attention.get() };
};

class OverviewAttention {
  cx;
  feed;
  selection = new OverviewAttentionState;
  inputs;
  bodies = new ShownBodies;
  hovered = null;
  inputFocused = false;
  beside = null;
  on = false;
  constructor(cx, feed) {
    this.cx = cx;
    this.feed = feed;
    this.inputs = new Inputs(cx, (focused) => {
      this.inputFocused = focused;
      setPanelFocus("agents", focused);
    });
    if (!checking5()) {
      cx.spawn(async (task) => {
        for (;; ) {
          await asks.changed();
          task.notify();
        }
      });
    }
  }
  close() {
    this.inputs.release();
  }
  leave() {
    if (!this.on)
      return;
    this.on = false;
    const forgotten = this.selection.leave();
    if (forgotten)
      asks.forget(forgotten);
    this.inputs.release();
    asks.questions.retry();
  }
  isFormLoading(key) {
    return asks.uis.get(key)?.state === "loading";
  }
  conversationBeside(groups, state) {
    if (checking5() || panelMode(liveLayout()) === "panel" || projectPageKey() !== null && heldConversation() === null)
      return null;
    return sessionInFront(groups, state.sessions, panes3())?.session.session ?? null;
  }
  isBeside(ref) {
    return this.beside !== null && sameSession(this.beside, ref);
  }
  uiOf(item) {
    if (item.ui?.type !== "a2ui" || checking5())
      return null;
    const key = askKey(item);
    const known = asks.uis.get(key);
    if (known)
      return known;
    const loading = { state: "loading" };
    asks.uis.set(key, loading);
    const reading = async () => {
      const result = await attentionUi(item.projectId, item.environmentId, item.attentionId).then((answer) => {
        if (answer === null)
          return { state: "failed", why: "No response from vibest." };
        const surface = surfaceOf(answer.messages);
        return surface === null ? { state: "summary" } : mountUi(surface);
      }, (cause) => ({ state: "failed", why: cause instanceof Error ? cause.message : String(cause) }));
      if (asks.uis.get(key) !== loading)
        return;
      asks.uis.set(key, result);
      asks.redraw();
    };
    this.cx.spawn(reading, { owner: null });
    return loading;
  }
  issueOfItem(item, disconnected) {
    if (item.issueId === null || checking5())
      return null;
    const update = issueUpdate(this.feed.issues, item);
    if (update !== null)
      return { number: update.number, title: update.title, status: update.status };
    const key = `${item.environmentId}:${item.issueId}`;
    if (disconnected) {
      const known = asks.issues.peek(key);
      return known === undefined ? null : known.loading ? "loading" : known.value;
    }
    const entry = asks.issues.read(key, (finish) => {
      this.cx.spawn(async () => {
        const found = await issueOf(item.projectId, item.environmentId, item.issueId).then((issue) => issue === null ? null : { number: issue.number, title: issue.title, status: issue.status }, () => null);
        finish(found);
        asks.redraw();
      }, { owner: null });
    });
    return entry.loading ? "loading" : entry.value;
  }
  linkedAsker({ environmentId, sessionId }, disconnected) {
    if (sessionId === null || checking5())
      return null;
    const ref = { environmentId, sessionId };
    const key = sessionKey(ref);
    if (disconnected) {
      const known = asks.askers.peek(key);
      return known && !known.loading ? known.value : null;
    }
    const entry = asks.askers.read(key, (finish) => {
      this.cx.spawn(async () => {
        const session = await linkedSession(ref).catch(() => null);
        finish(session);
        asks.redraw();
      }, { owner: null });
    });
    return entry.loading ? null : entry.value;
  }
  send(projectKey, item, message, cx) {
    const key = askKey(item);
    if (asks.busy.has(key))
      return;
    asks.busy.add(key);
    cx.notify();
    const sending = async () => {
      try {
        if (message === null)
          await resolveAttention(item.projectId, item.environmentId, item.attentionId);
        else
          await replyAttention(item.projectId, item.environmentId, item.attentionId, message);
        asks.uis.set(key, { state: "summary" });
        asks.busy.delete(key);
        this.selection.answered(projectKey, key);
        asks.redraw();
      } catch {
        asks.busy.delete(key);
        asks.redraw();
        notify4({
          title: `Couldn't ${message === null ? "resolve" : "answer"} ${oneLine2(item.summary)}`,
          level: "error"
        });
      }
    };
    this.cx.spawn(sending, { owner: null });
  }
  answer(projectKey, draft, payload, cx) {
    const key = askKey(draft.ref);
    const sending = async () => {
      await draft.send(payload, answerSession);
      if (draft.status === "sent")
        this.selection.answered(projectKey, key);
      asks.redraw();
    };
    this.cx.spawn(sending, { owner: null });
    cx.notify();
  }
  card(t, state, group, item, isOpen, closed, now) {
    const key = askKey(item);
    const id = "agent" in item ? `${sessionKey(item.agent.session)}-${item.requestId ?? "wait"}` : item.attentionId;
    const disconnected = isDisconnected(state, item.environmentId);
    const machine = environmentPlace(state, item.environmentId).label;
    const busy = asks.busy.has(key);
    const tone = disconnected || closed ? t.muted : t.foreground;
    const resolve = closed || "agent" in item ? null : item;
    const info = "agent" in item ? null : answerFor(group, item, disconnected);
    const liveAsker = "agent" in item ? item.agent.session : info?.context ?? null;
    const asker = liveAsker ?? (!("agent" in item) && info?.canAnswer ? this.linkedAsker(item, disconnected) : null);
    const issue = "agent" in item ? null : this.issueOfItem(item, disconnected);
    const issueKnown = issue !== null && issue !== "loading" ? issue : null;
    const draft = "agent" in item ? asks.questions.drafts.get(key) : undefined;
    const request = draft?.request;
    const agentForm = request && "fields" in request ? request : null;
    const fullSummary = "agent" in item ? agentForm?.title ?? item.summary : item.summary;
    const headSummary = oneLine2(fullSummary);
    const openLink = (() => {
      if (!isOpen || disconnected)
        return null;
      const openButton = (buttonId, open) => button(buttonId, "Open session").text_size(META).text_color(t.muted).hover((el) => el.text_color(t.foreground)).cursor_pointer().on_click((_e, cx) => {
        cx.stop_propagation();
        open(cx);
      }).child("Open session");
      if ("agent" in item) {
        if (this.isBeside(item.agent.session) || !item.agent.address)
          return null;
        return openButton(`attention-open-${id}`, (cx) => openSessionOrStart(group, { session: item.agent, environmentId: item.environmentId, fresh: false }, cx));
      }
      if (!info?.target?.session || this.isBeside(info.target.session.session))
        return null;
      const target = info.target;
      return openButton(`attention-open-${item.attentionId}`, (cx) => openSessionOrStart(group, target, cx));
    })();
    const issueLink = !("agent" in item) && issueKnown !== null ? disconnected ? div13().text_size(META).text_color(t.muted).child(`I-${issueKnown.number}`) : button(`attention-issue-${item.attentionId}`, `I-${issueKnown.number}`).text_size(META).text_color(t.muted).hover((el) => el.text_color(t.foreground)).cursor_pointer().tooltip(`I-${issueKnown.number} ${issueKnown.title}`).on_click((_e, cx) => {
      cx.stop_propagation();
      showAttentionIssue(group, item, lastActiveProjectTab(readProjectTabs(), group.key), {
        conversation: (shown, top) => openTop(shown, top, cx),
        home: showProjectHome,
        issue: showPanelIssue
      });
    }).child(`I-${issueKnown.number}`) : null;
    const body = (() => {
      if (!isOpen)
        return null;
      if ("agent" in item) {
        return agentInlineBody(t, {
          group,
          item,
          draft,
          isClosed: closed,
          status: asks.questions.status(state, item.agent.session),
          isBeside: this.isBeside(item.agent.session),
          inline: true,
          bodies: this.bodies,
          inputs: this.inputs,
          answer: (d, payload, cx) => this.answer(group.key, d, payload, cx)
        });
      }
      const shown = closed || disconnected ? asks.uis.get(key) : info.canAnswer ? this.uiOf(item) : null;
      return askInlineBody(t, state, {
        group,
        tile: null,
        item,
        closed,
        issue,
        context: asker,
        target: info.target,
        shown,
        sending: busy,
        isBeside: Boolean(info.target?.session && this.isBeside(info.target.session.session)),
        bodies: this.bodies,
        inputs: this.inputs,
        retry: (cx) => {
          asks.uis.delete(key);
          cx.notify();
        },
        send: (message, cx) => this.send(group.key, item, message, cx)
      });
    })();
    const facts = h_flex11().w_full().flex_wrap().items_center().gap(INLINE_GAP).when(asker !== null, (el) => el.child(svg6(icon(harnessVisual(asker.harness, []).icon)).size(INLINE_ICON).flex_none().text_color(t.muted)).child(div13().text_size(META).text_color(t.muted).child(asker.title))).child(div13().text_size(META).text_color(t.muted).child(ago(item.updatedAt, now))).when(machine !== null, (el) => el.child(div13().text_size(META).text_color(t.muted).child(`on ${machine}`))).when(issueLink !== null, (el) => el.child(issueLink)).when(openLink !== null, (el) => el.child(openLink)).when(disconnected, (el) => el.child(div13().text_size(META).text_color(t.muted).child("disconnected"))).when(closed, (el) => el.child(div13().text_size(META).text_color(t.muted).child("closed elsewhere")));
    const head = button(`ask-${id}`, headSummary || "Attention").flex_col().items_stretch().w_full().gap(CARD_PART_GAP).px(CARD_INSET_X).py(CARD_INSET_Y).rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_hover((hovered, cx) => {
      this.hovered = hovered ? key : this.hovered === key ? null : this.hovered;
      cx.notify();
    }).on_click((_e, cx) => {
      const forgotten = this.selection.toggle(group.key, key);
      if (forgotten)
        asks.forget(forgotten);
      if ("agent" in item && this.selection.openKey(group.key) === key)
        asks.questions.retry(item.agent.session);
      cx.notify();
    }).child(h_flex11().w_full().items_start().gap(INLINE_GAP).child(div13().flex_1().min_w(0).text_size(BODY).font_medium().text_color(tone).when(isOpen, (el) => el.whitespace_normal().child(fullSummary)).when(!isOpen, (el) => el.max_h(LIST_TITLE_MAX).overflow_hidden().child(headSummary))).child(h_flex11().flex_none().items_center().gap(INLINE_GAP_TIGHT).when(resolve !== null && (isOpen || this.hovered === key) && !busy && !disconnected, (el) => el.child(dismissOrResolveButton(t, resolve, (cx) => this.send(group.key, resolve, null, cx)))).child(chevron(isOpen).text_color(t.muted)))).child(facts);
    return raisedSurface(t, v_flex10().id(`overview-ask-${id}`).flex_none().w_full()).child(head).when(body !== null, (el) => el.child(div13().w_full().h(1).bg(t.border)).child(v_flex10().id(`attention-open-body-${id}`).w_full().px(CARD_INSET_X).py(12).gap(12).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(body)));
  }
  render(t, state, groups, group, now, visible) {
    const empty = { elements: [], headingOffset: null, cardOffsets: new Map };
    if (!group || !visible) {
      this.leave();
      return empty;
    }
    const data = hubData();
    if (data === null)
      return empty;
    this.on = true;
    this.beside = this.conversationBeside(groups, state);
    if (!checking5() && takeOverviewAttention())
      this.selection.requestSection();
    const members = new Set(group.members.map(memberKeyOf));
    const here = ({ environmentId, projectId }) => members.has(`${environmentId}:${projectId}`);
    const open = asks.questions.rows(state, data, this.cx, here);
    const unlisted = new Set(asks.unlisted(open).filter(here));
    const openHere = open.filter(here);
    const items = [...unlisted, ...openHere];
    const gone = (item) => unlisted.has(item) && asks.isClosed(state, item);
    const { openKey, forgotten } = this.selection.syncVisible(group.key, items, gone);
    if (forgotten)
      asks.forget(forgotten);
    if (openKey === null)
      this.inputs.release();
    if (items.length === 0)
      return empty;
    const openCount = openHere.length;
    const title = openCount === 0 ? "Waiting for you" : `${openCount} waiting for you`;
    const elements = [sectionLabel(title, t.blocked)];
    const cardOffsets = new Map;
    items.forEach((item, index) => {
      const key = askKey(item);
      cardOffsets.set(key, index + 1);
      elements.push(this.card(t, state, group, item, openKey === key, gone(item), now));
    });
    return { elements, headingOffset: 0, cardOffsets };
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

// packages/state/src/worktrees.ts
var trimmed = (path) => path.length > 1 ? path.replace(/\/+$/, "") : path;
var samePath = (a, b) => trimmed(a) === trimmed(b);
var parentOf = (path) => trimmed(path).replace(/\/[^/]*$/, "") || "/";
var ownsWorktree = (directory, worktree) => samePath(directory, worktree) || samePath(directory, parentOf(worktree));
var soleTitle = (owners, worktree) => {
  const [first, ...rest] = owners.filter((s) => ownsWorktree(s.directory, worktree));
  return rest.every((s) => s.sessionId === first?.sessionId) ? first?.title || null : null;
};
var parseWorktrees = (porcelain) => porcelain.split(`

`).flatMap((block) => {
  const lines = block.split(`
`).filter(Boolean);
  const field = (name) => lines.find((line) => line.startsWith(`${name} `))?.slice(name.length + 1) ?? null;
  const path = field("worktree");
  if (path === null || lines.some((line) => line === "bare" || line.startsWith("prunable")))
    return [];
  return [{ path, branch: field("branch")?.replace(/^refs\/heads\//, "") ?? null, head: field("HEAD") ?? "" }];
});

// packages/state/src/pulls.ts
var PROGRESS_LABELS = {
  checksRunning: "Checks running",
  checksPassed: "Checks passed",
  notReviewed: "Not reviewed",
  approved: "Approved"
};
var ROW = "number title url state isDraft additions deletions updatedAt headRefName";
var STEPS = "mergeable reviewDecision commits(last: 1) { nodes { commit { statusCheckRollup { state } } } }";
var repositoryQuery = (name, index, fields) => {
  const [owner, repo] = name.split("/");
  return `r${index}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(repo)}) { ${fields} }`;
};
var CONNECTIONS = ["open", "merged", "closed"];
var listQuery = (names, of) => {
  const row = of === "open" ? `${ROW} ${STEPS}` : ROW;
  const newest = `pullRequests(first: 100, states: ${of.toUpperCase()}, orderBy: {field: UPDATED_AT, direction: DESC}) { totalCount nodes { ${row} } }`;
  return `query { ${names.map((name, i) => repositoryQuery(name, i, newest)).join(" ")} }`;
};
var pullState = (state, draft) => state === "MERGED" ? "merged" : state === "CLOSED" ? "closed" : draft ? "draft" : "open";
var checksOf2 = (pull) => pull.commits?.nodes[0]?.commit.statusCheckRollup?.state;
var progress = (pull) => {
  if (pull.state !== "OPEN")
    return [];
  const checks = checksOf2(pull);
  return [
    ...checks === "SUCCESS" ? ["checksPassed"] : [],
    ...checks === "PENDING" || checks === "EXPECTED" ? ["checksRunning"] : [],
    ...pull.reviewDecision === "APPROVED" ? ["approved"] : [],
    ...pull.reviewDecision === "REVIEW_REQUIRED" ? ["notReviewed"] : []
  ];
};
var blockers = (pull) => {
  if (pull.state !== "OPEN")
    return [];
  const checks = checksOf2(pull);
  return [
    ...checks === "FAILURE" || checks === "ERROR" ? ["checks"] : [],
    ...pull.mergeable === "CONFLICTING" ? ["conflicts"] : [],
    ...pull.reviewDecision === "CHANGES_REQUESTED" ? ["changes"] : []
  ];
};
var reply = (json) => {
  const parsed = JSON.parse(json);
  if (parsed.errors?.length)
    throw new Error(parsed.errors[0].message);
  return parsed.data;
};
var NONE = { loaded: 0, total: 0 };
var NO_PULLS = { rows: [], totals: { open: NONE, merged: NONE, closed: NONE } };
var connectionOf = (state) => state === "draft" ? "open" : state;
var pullRows = (json, repos, owners, of, known) => {
  const data = reply(json);
  const pages = repos.map((_, index) => data[`r${index}`].pullRequests);
  const rows = repos.flatMap(({ name, worktrees }, index) => {
    const agent = (branch) => {
      const tree = worktrees.find((w) => w.branch === branch);
      return tree ? soleTitle(owners, tree.path) : null;
    };
    return pages[index].nodes.map((pull) => ({
      url: pull.url,
      repository: name,
      number: pull.number,
      title: pull.title,
      state: pullState(pull.state, pull.isDraft),
      branch: pull.headRefName,
      additions: pull.additions,
      deletions: pull.deletions,
      updatedAt: Date.parse(pull.updatedAt),
      blockers: blockers(pull),
      progress: progress(pull),
      agent: agent(pull.headRefName)
    }));
  });
  const fresh = new Set(rows.map((row) => row.url));
  const kept = known.rows.filter((row) => connectionOf(row.state) !== of && !fresh.has(row.url));
  const total = pages.reduce((n, page) => n + page.totalCount, 0);
  return { rows: [...kept, ...rows], totals: { ...known.totals, [of]: { loaded: rows.length, total } } };
};
var checkState = (node) => {
  const value = node.__typename === "CheckRun" ? node.conclusion : node.state;
  if (value === "SUCCESS" || value === "NEUTRAL" || value === "SKIPPED")
    return "pass";
  if (!value || value === "PENDING" || value === "EXPECTED")
    return "pending";
  return "fail";
};
var detailQuery = (name, number) => `query { ${repositoryQuery(name, 0, `pullRequest(number: ${number}) {
      number title url state isDraft body author { login } headRefName baseRefName additions deletions
      files(first: 100) { totalCount nodes { path additions deletions } }
      commits(first: 100) { totalCount nodes { commit { abbreviatedOid messageHeadline committedDate author { name user { login } } } } }
      tip: commits(last: 1) { nodes { commit { statusCheckRollup { contexts(first: 100) { totalCount nodes {
        __typename ... on CheckRun { name conclusion } ... on StatusContext { context state }
      } } } } } }
      reviews(first: 100) { totalCount nodes { author { login } state body submittedAt } }
    }`)} }`;
var REVIEW_LABELS = new Map([
  ["APPROVED", "Approved"],
  ["CHANGES_REQUESTED", "Requested changes"],
  ["COMMENTED", "Commented"],
  ["DISMISSED", "Dismissed"],
  ["PENDING", "Pending"]
]);
var pullDetail = (json) => {
  const pull = reply(json).r0.pullRequest;
  if (!pull)
    throw new Error("Pull request not found");
  const contexts = pull.tip.nodes[0]?.commit.statusCheckRollup?.contexts;
  const checks = (contexts?.nodes ?? []).map((node) => ({
    name: (node.__typename === "CheckRun" ? node.name : node.context) ?? "",
    state: checkState(node)
  }));
  return {
    number: pull.number,
    title: pull.title,
    url: pull.url,
    state: pullState(pull.state, pull.isDraft),
    body: pull.body,
    author: pull.author?.login ?? null,
    head: pull.headRefName,
    base: pull.baseRefName,
    additions: pull.additions,
    deletions: pull.deletions,
    files: pull.files.nodes,
    fileCount: pull.files.totalCount,
    commitCount: pull.commits.totalCount,
    commits: pull.commits.nodes.map(({ commit }) => ({
      oid: commit.abbreviatedOid,
      headline: commit.messageHeadline,
      at: Date.parse(commit.committedDate),
      author: commit.author?.user?.login ?? commit.author?.name ?? null
    })),
    checks,
    checkCount: contexts?.totalCount ?? 0,
    passed: checks.filter((check) => check.state === "pass").length,
    reviewCount: pull.reviews.totalCount,
    reviews: pull.reviews.nodes.map((review) => ({
      author: review.author?.login ?? null,
      state: REVIEW_LABELS.get(review.state) ?? review.state,
      body: review.body,
      at: review.submittedAt === null ? null : Date.parse(review.submittedAt)
    }))
  };
};
var OFFLINE = "Offline";
var NO_ANSWER = "GitHub did not answer";
var AWAY = /is unreachable|still connecting to|lost the line to|didn't answer within|needs a login/i;
var CORE_GONE = /lost the core|no reply from core|the core (stopped|restarted)/i;
var install = (machine) => `Install the GitHub CLI on ${machine ?? "this computer"}`;
var ghNotStarted = (error, machine) => {
  if (AWAY.test(error) || CORE_GONE.test(error))
    return OFFLINE;
  return /no such file|not found|not installed|enoent/i.test(error) ? install(machine) : NO_ANSWER;
};
var ghFailed = (code, stderr, machine) => {
  if (code === 127)
    return install(machine);
  if (code === 4 || /gh auth login|HTTP 401|bad credentials/i.test(stderr))
    return `Run gh auth login on ${machine ?? "this computer"}`;
  return /error connecting|dial tcp|no such host|network is unreachable/i.test(stderr) ? OFFLINE : NO_ANSWER;
};

// packages/state/src/finish.ts
var branchQuery = (repository, branch) => `query { ${repositoryQuery(repository, 0, `pullRequests(headRefName: ${JSON.stringify(branch)}, first: 10, orderBy: {field: CREATED_AT, direction: DESC}) { nodes { number url state isDraft headRefOid isCrossRepository } }`)} }`;
var branchPull = (json) => {
  const { nodes } = reply(json).r0.pullRequests;
  const pull = nodes.find((each) => !each.isCrossRepository);
  return pull ? { number: pull.number, url: pull.url, state: pullState(pull.state, pull.isDraft), tip: pull.headRefOid } : null;
};
var COMMIT_PUSH_OPEN = "Commit, push and open a pull request";
var PUSH_OPEN = "Push and open a pull request";
var ON_A_NEW_BRANCH = new Map([
  [COMMIT_PUSH_OPEN, "Commit on a new branch, push it and open a pull request"],
  [PUSH_OPEN, "Put the commits on a new branch, push it and open a pull request"]
]);
var isOpen = (state) => state === "open" || state === "draft";
var LOOKS = "GitHub looks whether it can be merged…";
var nextQuery = (repository, number) => `query { ${repositoryQuery(repository, 0, `viewerPermission squashMergeAllowed mergeCommitAllowed rebaseMergeAllowed pullRequest(number: ${number}) { id headRefOid isCrossRepository mergeable mergeStateStatus reviewDecision }`)} }`;
var CAN_WRITE = ["ADMIN", "MAINTAIN", "WRITE"];
var CAN_MERGE = ["CLEAN", "HAS_HOOKS", "UNSTABLE"];
var mergeWay = (now) => {
  if (!CAN_WRITE.includes(now.viewerPermission ?? ""))
    return null;
  if (now.squashMergeAllowed)
    return { method: "SQUASH", commits: "as one commit" };
  if (now.mergeCommitAllowed)
    return { method: "MERGE", commits: "with a merge commit" };
  return now.rebaseMergeAllowed ? { method: "REBASE", commits: "with each of its commits" } : null;
};
var ready = (id) => ({
  label: "Ready for review",
  doing: "Marking as ready…",
  failed: "Couldn't mark it as ready",
  question: null,
  mutation: `mutation { markPullRequestReadyForReview(input: {pullRequestId: ${JSON.stringify(id)}}) { clientMutationId } }`
});
var merge = (now, pull) => {
  const way = mergeWay(now);
  const { id, headRefOid } = now.pullRequest;
  return way && {
    label: "Merge",
    doing: "Merging…",
    failed: "Couldn't merge",
    question: { title: `Merge #${pull.number}?`, detail: `${pull.title} goes into ${pull.base} ${way.commits}.` },
    mutation: `mutation { mergePullRequest(input: {pullRequestId: ${JSON.stringify(id)}, mergeMethod: ${way.method}, expectedHeadOid: ${JSON.stringify(headRefOid)}}) { clientMutationId } }`
  };
};
var wait = (why) => ({ kind: "wait", why });
var pullErrand = (now, pull, label, words) => {
  const { name, words: task } = pullTask(pull.number, pull.title, pull.head);
  return {
    label,
    about: pull.url,
    branch: now.pullRequest.isCrossRepository ? null : pull.head,
    words,
    task: `${task}${words}
`,
    name
  };
};
var pullNext = (now, pull) => {
  if (!isOpen(pull.state))
    return null;
  const { id, headRefOid, mergeable, mergeStateStatus, reviewDecision } = now.pullRequest;
  const ask = (label, words) => ({ kind: "ask", errand: pullErrand(now, pull, label, words) });
  if (mergeable === "CONFLICTING")
    return ask("Resolve the conflicts", `Resolve the conflicts with ${pull.base} of ${pull.url}`);
  const failing = pull.checks.filter((check) => check.state === "fail").map((check) => check.name);
  if (failing.length > 0)
    return ask("Fix the failing checks", `Fix the failing checks (${failing.join(", ")}) of ${pull.url}`);
  if (pull.state === "draft")
    return { kind: "do", act: ready(id) };
  if (pull.checks.some((check) => check.state === "pending"))
    return wait(PROGRESS_LABELS.checksRunning);
  const last = pull.commits.length < pull.commitCount ? undefined : pull.commits.at(-1);
  if (last && !headRefOid.startsWith(last.oid))
    return wait(LOOKS);
  if (CAN_MERGE.includes(mergeStateStatus)) {
    const act = merge(now, pull);
    return act ? { kind: "do", act } : wait("Can be merged");
  }
  if (mergeStateStatus === "UNKNOWN")
    return wait(LOOKS);
  if (mergeStateStatus === "BEHIND")
    return wait("Behind its base branch");
  if (reviewDecision === "CHANGES_REQUESTED")
    return ask("Address the review", `Address the review of ${pull.url}`);
  return wait(reviewDecision === "REVIEW_REQUIRED" ? PROGRESS_LABELS.notReviewed : "Blocked by a rule of the repository");
};
var follows = (url) => {
  const pull = githubPull(url);
  return pull && `Follow ${pull.repository}#${pull.number}`;
};
var pullFollow = (now, pull) => {
  const name = follows(pull.url);
  if (!isOpen(pull.state) || name === null)
    return null;
  return {
    ...pullErrand(now, pull, "Follow until merged", `Follow ${pull.url} until it is merged or closed: have a vibest automation named "${name}" watch its checks, conflicts and reviews, repair what you can and tell me what you cannot.`),
    about: `${pull.url} until merged`
  };
};
var pullSteps = (json, pull) => {
  const now = reply(json).r0;
  return { next: pullNext(now, pull), follow: pullFollow(now, pull) };
};
var ghRefused = (code, stderr, machine) => {
  const what = ghFailed(code, stderr, machine);
  const why = /^gh: ([^]*)$/.exec(stderr.trim())?.[1];
  return why !== undefined && what === NO_ANSWER ? why : what;
};

// apps/vibest-herdr-app-layout/src/shared/github.ts
class GitHubNotice extends Error {
}
var TIMEOUT = 15000;

class GitHub {
  run;
  constructor(run) {
    this.run = run;
  }
  async exec(place, command, args, cwd = place.cwd) {
    try {
      return await this.run(command, args, { cwd, on: place.on, timeout: TIMEOUT });
    } catch (error) {
      throw new GitHubNotice(ghNotStarted(String(error), place.on));
    }
  }
  async api(place, args, why = ghFailed) {
    const result = await this.exec(place, "gh", ["api", ...args, "--hostname", "github.com"]);
    if (result.code === 0)
      return result.stdout;
    throw new GitHubNotice(why(result.code, result.stderr, place.on));
  }
  graphql(place, query) {
    return this.api(place, ["graphql", "-f", `query=${query}`]);
  }
  async worktrees(place, path) {
    const trees = await this.exec(place, "git", ["worktree", "list", "--porcelain"], path).catch(() => null);
    return trees?.code === 0 ? parseWorktrees(trees.stdout) : [];
  }
  async list(place, known, show) {
    const repos = await Promise.all(place.repositories.map(async ({ path, name }) => ({ name, worktrees: await this.worktrees(place, path) })));
    const names = repos.map((r) => r.name);
    let list = known;
    const asked = await Promise.allSettled(CONNECTIONS.map(async (of) => {
      const reply = await this.graphql(place, listQuery(names, of));
      const before = new Set(list.rows);
      list = pullRows(reply, repos, place.owners, of, list);
      show(list, list.rows.filter((row) => !before.has(row)));
    }));
    const failed = asked.find((each) => each.status === "rejected");
    if (failed)
      throw failed.reason;
    return list;
  }
  async pull(place, repository, number) {
    const folder = place.repositories.find((each) => each.name.toLowerCase() === repository.toLowerCase());
    const [shown, now, worktrees] = await Promise.all([
      this.graphql(place, detailQuery(repository, number)),
      this.graphql(place, nextQuery(repository, number)).catch(() => null),
      folder ? this.worktrees(place, folder.path) : []
    ]);
    const detail = pullDetail(shown);
    return { detail, worktrees, ...now === null ? { next: null, follow: null } : pullSteps(now, detail) };
  }
  async branchPull(place, repository, branch) {
    return branchPull(await this.graphql(place, branchQuery(repository, branch)));
  }
  async act(place, mutation) {
    await this.api(place, ["graphql", "-f", `query=${mutation}`], ghRefused);
  }
  diff(place, repository, number) {
    return this.api(place, [`repos/${repository}/pulls/${number}`, "-H", "Accept: application/vnd.github.v3.diff"]);
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/review-pulls.ts
var pullsDemand = (options) => {
  if (options.overviewShown) {
    const readKey = reviewPullsKey(options.projectKey, options.ready);
    return readKey === null ? null : { scope: "overview", readKey };
  }
  if (options.showingIssues && options.activeIssue !== null && hasPull(options.activeIssue)) {
    return { scope: "issue", readKey: `issues:${options.projectKey}:${options.bundleLoadedAt}` };
  }
  return null;
};
var githubPullReader = (run) => {
  const github = new GitHub(run);
  return (place, known, show) => github.list(place, known, (list) => show(list));
};

class ReviewPulls {
  read;
  lists = new Map;
  askedKeys = new Map;
  readingKeys = new Map;
  active = null;
  constructor(read) {
    this.read = read;
  }
  rows(projectKey) {
    return this.lists.get(projectKey)?.rows ?? [];
  }
  leave(projectKey) {
    this.askedKeys.delete(projectKey);
    this.readingKeys.delete(projectKey);
    if (this.active?.projectKey === projectKey)
      this.active = null;
  }
  follow(projectKey, demand, place, cx) {
    const nextScope = demand?.scope ?? null;
    if (this.active !== null && (this.active.projectKey !== projectKey || this.active.scope !== nextScope)) {
      this.leave(this.active.projectKey);
    }
    if (demand === null)
      return;
    this.active = { projectKey, scope: demand.scope };
    this.syncOnce(projectKey, demand.readKey, place, cx);
  }
  syncOnce(projectKey, readKey, place, cx) {
    if (readKey === null || place === null || place.repositories.length === 0)
      return;
    if (this.askedKeys.get(projectKey) === readKey || this.readingKeys.get(projectKey) === readKey)
      return;
    this.readingKeys.set(projectKey, readKey);
    const known = this.lists.get(projectKey) ?? NO_PULLS;
    cx.spawn(async (task) => {
      try {
        const fresh = await this.read(place, known, (partial) => {
          if (this.readingKeys.get(projectKey) === readKey) {
            this.lists.set(projectKey, partial);
            task.notify();
          }
        });
        if (this.readingKeys.get(projectKey) === readKey)
          this.lists.set(projectKey, fresh);
      } catch {
        this.lists.set(projectKey, this.lists.get(projectKey) ?? known);
      } finally {
        if (this.readingKeys.get(projectKey) === readKey) {
          this.readingKeys.delete(projectKey);
          this.askedKeys.set(projectKey, readKey);
          task.notify();
        }
      }
    });
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/review-work.ts
var MAX_FOLDERS = 64;
var folderKey2 = (folder, on) => `${on ?? ""}:${folder}`;
var workStamp = (session) => `${session.session.activeAt ?? 0}:${session.session.execution?.executionId ?? ""}:${session.branch}`;

class ReviewWork {
  read;
  reading = new Map;
  saidMap = new Map;
  constructor(read) {
    this.read = read;
  }
  leave() {
    this.reading.clear();
  }
  sync(shown, machineOf, cx) {
    const wanted = new Map;
    for (const session of shown) {
      const on = machineOf(session);
      const folder = session.session.directory;
      if (on === undefined || !folder)
        continue;
      const key = folderKey2(folder, on);
      const stamp = workStamp(session);
      const existing = wanted.get(key);
      if (!existing || stamp > existing.stamp)
        wanted.set(key, { folder, on, stamp });
    }
    for (const [key, stamp] of this.reading) {
      if (wanted.get(key)?.stamp !== stamp)
        this.reading.delete(key);
    }
    for (const [key, target] of wanted) {
      if (this.saidMap.get(key)?.stamp === target.stamp || this.reading.get(key) === target.stamp)
        continue;
      this.reading.set(key, target.stamp);
      cx.spawn(async (task) => {
        const summary = await this.read(target.folder, target.on).catch(() => null);
        if (this.reading.get(key) === target.stamp) {
          this.reading.delete(key);
          this.saidMap.set(key, { stamp: target.stamp, summary });
          task.notify();
        }
      });
    }
    if (this.saidMap.size > MAX_FOLDERS) {
      for (const key of this.saidMap.keys()) {
        if (!wanted.has(key))
          this.saidMap.delete(key);
      }
    }
  }
  said(session, on) {
    if (on === undefined || !session.session.directory)
      return null;
    return this.saidMap.get(folderKey2(session.session.directory, on))?.summary ?? null;
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/view.ts
import { v_flex as v_flex19 } from "gpui-base";
import { div as div22 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/agents-panel.ts
import { h_flex as h_flex12, v_flex as v_flex11 } from "gpui-base";
import { div as div14 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/away-line.ts
var offlineLine = (environments, computer) => computer.status === "needs_login" ? environmentNote(environments, computer) : `${computer.name} is disconnected.`;

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/agents-panel.ts
var statusText = (t, status) => readable("status", statusLabel(status)).flex_none().text_size(META).text_color(t[STATUS_TONE[status]]);
var AGENT_TILE = 18;
var TAG_ICON = 12;
var DEPTH_INSET = 16;
var LETTER_WIDTH = META * 0.6;
var ISSUE_PREFIX_WIDTH = LETTER_WIDTH;
var written = (words) => words.length * LETTER_WIDTH;
var tagWidth = (words) => written(words) + TAG_INSET_X * 2;
var agentIcon = (harness) => toolTile(harnessVisual(harness, []).icon, AGENT_TILE);
var cardAttribute = (t, text) => div14().flex_initial().min_w(0).truncate().text_size(META).text_color(t.muted).child(text);
var issueTag = (t, issue, agent) => button(`agent-issue-${issue.issueId}`, `Open I-${issue.number} for`, agent).flex_none().h(TAG_HEIGHT).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded(MENU_ITEM_RADIUS).bg(t.hover).text_size(META).font_medium().cursor_pointer().hover((el) => el.bg(hoverFill(t))).on_click((_e, cx) => {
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
  }).ml(item.depth * DEPTH_INSET).text_color(t.muted).when(s.away === true, (el) => el.opacity(0.6)).gap(CARD_PART_GAP).child(h_flex12().gap(INLINE_GAP).items_center().child(agentIcon(s.session.harness)).child((s.address ? oneLine(s.session.title).id(`${id}-title`) : readableLine(`${id}-title`, s.session.title, name)).flex_initial().min_w(0).text_size(BODY).text_color(isBusy(shownStatus(s)) ? t.foreground : t.muted).tooltip(s.session.title)).when(item.under > 0, (el) => el.child(iconButton(t, id + "-fold", item.folded ? "chevron-right" : "chevron-down", item.folded ? "Show the agents under it" : "Hide the agents under it", (cx) => ui.toggleGroup(sessionKey(s.session), cx)).size(18))).when(item.pinned, (el) => el.child(cardAttribute(t, "Pinned").flex_none())).when(item.role !== null, (el) => el.child(cardAttribute(t, item.role ?? "").flex_none())).child(div14().flex_1()).when(!s.away, (el) => el.child(statusText(t, shownStatus(s)))).child(div14().flex_none().text_size(META).text_color(t.muted).child(relativeTime(s.session.activeAt, now)))).when(why !== null, (el) => el.child(div14().id(`${id}-failure`).min_w(0).truncate().text_size(META).text_color(t.muted).tooltip(why).child(why))).when(placed, (el) => el.child(h_flex12().gap(INLINE_GAP).items_center().when(item.folded, (row) => row.child(cardAttribute(t, under).flex_none())).when(item.folded && item.waiting > 0, (row) => row.child(div14().flex_none().text_size(META).text_color(t.blocked).child(waiting))).children(item.issues.slice(0, line.issues).map((issue) => issueTag(t, issue, name))).when(more > 0, (row) => row.child(cardAttribute(t, `+${more}`).flex_none())).when(line.branch, (row) => row.child(cardAttribute(t, branch).id(`${id}-branch`).tooltip(branch))).when(!s.local, (row) => row.child(div14().flex_initial().min_w(0).truncate().when(line.branch, (el) => el.flex_none()).px(TAG_INSET_X).rounded(MENU_ITEM_RADIUS).bg(t.hover).text_size(META).child(machine)))));
};
var earlierCard = (t, session, now, state, group, ui) => {
  const id = `agent-${sessionKey(session)}`;
  const place = group?.members.find((m) => m.environmentId === session.environmentId)?.label;
  const title = session.title || session.sessionId;
  const name = sessionName(session, place);
  const local = session.environmentId === state.localEnvironmentId;
  const machine = place ?? session.environmentId;
  return card(t, id, `Open agent ${name}`, () => ui.openEarlier(session), isLight(t) ? t.foreground : t.muted).text_color(t.muted).gap(CARD_PART_GAP).child(h_flex12().gap(INLINE_GAP).items_center().child(agentIcon(session.harness)).child(oneLine(title).id(`${id}-title`).flex_initial().min_w(0).text_size(BODY).text_color(t.muted).tooltip(title)).child(div14().flex_1()).child(readable("status", "Ended").flex_none().text_size(META).text_color(t.unknown)).child(div14().flex_none().text_size(META).text_color(t.muted).child(relativeTime(lastSpoke(session), now)))).when(!local, (el) => el.child(h_flex12().gap(INLINE_GAP).items_center().child(div14().flex_initial().min_w(0).truncate().px(TAG_INSET_X).rounded(RADIUS_SMALL).bg(t.hover).text_size(META).child(machine))));
};
var earlierSection = (t, state, now, group, ui) => {
  const open = ui.earlierShown > 0;
  const shown = open ? ui.earlier.slice(0, ui.earlierShown) : [];
  const more = open && ui.earlier.length > ui.earlierShown;
  const heading = button("agents-earlier", `Earlier ${ui.earlier.length}`).w_full().h(HEADING_HEIGHT).px(CARD_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => ui.toggleEarlier(cx)).child(iconPlace(chevron(open).text_color(t.muted))).child(div14().text_size(META).font_medium().text_color(t.muted).child("Earlier")).child(div14().text_size(META).text_color(t.muted).child(String(ui.earlier.length)));
  if (!open)
    return heading;
  return v_flex11().w_full().gap(CARD_STACK_GAP).child(heading).children(shown.map((session) => earlierCard(t, session, now, state, group, ui))).when(more, (el) => el.child(h_flex12().child(actionPill(t, "agents-more", "Show more", "Show more", false, false, (cx) => ui.moreEarlier(cx)))));
};
var agentsBody = (t, shown, state, now, ui) => {
  const group = shown?.group;
  const cards = ui.agents;
  const offline = projectOfflineEnvironments(group, state.environments);
  return v_flex11().id("agents-list").role("list").flex_1().min_h(0).px(PANEL_INSET).pb(PANEL_INSET).gap(CARD_STACK_GAP).overflow_y_scrollbar().when(cards.length === 0 && ui.earlier.length === 0, (el) => el.child(readable("agents-empty", group ? "Ask your agent to start others. They appear here." : "No vibest projects yet.").text_size(BODY).text_color(t.muted))).children(cards.map((item) => agentCard(t, item, now, group, ui))).when(ui.earlier.length > 0, (el) => el.child(earlierSection(t, state, now, group, ui))).children(offline.map((m) => div14().id(`offline-${m.environmentId}`).px(CARD_INSET_X).text_size(BODY).text_color(t.muted).truncate().child(offlineLine(state.environments, m))));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issues-panel.ts
import { h_flex as h_flex14, Input as Input4, v_flex as v_flex15 } from "gpui-base";
import { div as div18, svg as svg9 } from "gpui-kit";
import { openOverlay as openOverlay5 } from "herdr";

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-chips.ts
var namedChips = ({ issue, chips }) => withControlNames(chips, (chip) => controlName(chip.name, `for I-${issue.number}`)).map((chip) => chip.note ? { ...chip, controlName: `${chip.controlName}. ${chip.note}` } : chip);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-menu.ts
import { Checkbox, Input as Input2, Popover as Popover2, v_flex as v_flex13 } from "gpui-base";
import { div as div16, svg as svg7 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/menu.ts
import { Popover, v_flex as v_flex12 } from "gpui-base";
import { div as div15 } from "gpui-kit";
var menuSurface = (t, el) => el.role("menu").bg(t.popover).p(MENU_PAD).text_size(BODY);
var menuBox = (t, el) => menuSurface(t, el).rounded(CARD_RADIUS).border(1).border_color(t.border).shadow_md();
var menuItem = (el) => el.h(MENU_ROW_H).px(CONTROL_INSET_X).gap(INLINE_GAP).rounded(MENU_ITEM_RADIUS).items_center();

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-menu.ts
var menu = (t) => menuBox(t, v_flex13().w(208)).text_color(t.foreground).on_mouse_down("left", (_, cx) => cx.stop_propagation());
var item = (t, row) => menuItem(row).cursor_pointer().hover((el) => el.bg(t.hover));
var statusMenu = (t, state, issue) => {
  const input = issue ? state.statusSearch : state.filterSearch;
  const query = input.value().toLowerCase().trim();
  return menu(t).id("issue-status-menu").role("menu").child(Input2.new(input).accessibility_label(issue ? controlName("Search statuses for", `I-${issue.number}`) : "Filter statuses").h(HEADING_HEIGHT).text_size(BODY).text_color(t.foreground)).children(ISSUE_ORDER.filter((s) => issueLabel(s).toLowerCase().includes(query)).map((status) => {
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
        state.searchFolds.clear();
        state.match = 0;
        state.reveal = true;
        cx.notify();
      }
    }).child(iconPlace(statusIcon(t, status, INLINE_ICON))).child(div16().flex_1().child(issueLabel(status))).child(div16().size(INLINE_ICON).rounded(3).when(!issue, (el) => el.border_1().border_color(t.border)).when(selected, (el) => el.child(svg7(icon("check")).size_full().text_color(t.foreground))));
  }));
};
var trigger = (t, id, name, tip = name) => button(id, name).size(HIT_BOX).flex_none().items_center().justify_center().cursor_pointer().rounded(RADIUS).tooltip(tip).hover((el) => el.bg(hoverOnGround(t)));
var popover = (id, state, trigger, content) => Popover2.new(id).open(state.menu === id).on_open_change((open, cx) => {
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
var statusFilter = (t, state) => clickPopover("filter-status", state, trigger(t, "issues-filter", "Filter by status").when(state.statuses.size > 0, (el) => el.bg(t.border)).child(svg7(icon("filter")).size(CHROME_ICON).text_color(state.statuses.size ? t.accent : t.muted)), () => statusMenu(t, state)).anchor("top_right");
var changeId = (issue) => "change-status-" + issue.issueId;
var issueStatus = (t, state, issue) => clickPopover(changeId(issue), state, trigger(t, "issue-status-" + issue.issueId, controlName("Change status for", `I-${issue.number}`), "Change status: " + issueLabel(issue.status)).child(statusIcon(t, issue.status)), () => statusMenu(t, state, issue));
var issueStatusBadge = (t, state, issue) => clickPopover(`page-${changeId(issue)}`, state, button("issue-page-status", controlName("Change status:", issueLabel(issue.status))).h(TAG_HEIGHT).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded(MENU_ITEM_RADIUS).bg(t.hover).hover((el) => el.bg(hoverOnGround(t))).cursor_pointer().tooltip("Change status").child(statusIcon(t, issue.status, INLINE_ICON)).child(div16().text_size(META).font_medium().text_color(t.foreground).child(issueLabel(issue.status))).child(svg7(icon("chevron-down")).size(INLINE_ICON).flex_none().text_color(t.muted)), () => statusMenu(t, state, issue));
var startAgent = ({ projectId, environmentId }, { issueId, number, title }) => {
  const { chosen } = panelProject();
  if (chosen)
    startWithTask(chosen.group, { ...issueTask(number, title), issue: { issueId, projectId, environmentId } }, environmentId);
};
var issueMenu = (t, state, issue, row) => popover("actions-" + issue.issueId, state, row, () => menu(t).id("issue-actions").role("menu").child(item(t, button("issue-actions-status", "Status for", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.setMenu(changeId(issue), cx);
}).child(statusIcon(t, issue.status)).child(div16().flex_1().child("Status")).child(svg7(icon("chevron-right")).size(INLINE_ICON))).child(item(t, button("issue-actions-rename", "Rename", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.startRename(issue, cx);
}).child(svg7(icon("square-pen")).size(INLINE_ICON)).child("Rename")).child(item(t, button("issue-actions-start", "Start an agent on", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.setMenu("", cx);
  startAgent(state, issue);
}).child(svg7(icon("terminal")).size(INLINE_ICON)).child("Start an agent"))).mouse_button("right");

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-page.ts
import { h_flex as h_flex13, Input as Input3, v_flex as v_flex14 } from "gpui-base";
import { div as div17, svg as svg8 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/panel-icons.ts
var PULL_ICONS = {
  open: "pull-request",
  draft: "pull-request-draft",
  merged: "git-merge",
  closed: "pull-request-closed"
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-page.ts
var LEAD_TILE = 18;
var READ_MAX = 760;
var AGE_MIN = 32;
var place2 = (sign) => h_flex13().w(LEAD_TILE).h(BODY_LINE_PX).flex_none().items_center().justify_center().child(sign);
var section = (t, one, more, rows) => {
  if (rows.length === 0)
    return null;
  const plural = more !== null && rows.length > 1;
  const label = plural ? more : one;
  return v_flex14().w_full().child(h_flex13().h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).items_center().child(div17().text_size(META).font_medium().text_color(t.muted).child(label)).when(plural, (el) => el.child(div17().text_size(META).text_color(t.muted).child(String(rows.length))))).children(rows);
};
var lineRow = (t, id, sign, words, below, tone, trailing, onClick) => {
  const base = onClick !== null ? button(id, words).cursor_pointer().hover((el) => el.bg(t.hover)).on_click((_e, cx) => onClick(cx)) : h_flex13().id(id);
  return base.w_full().px(CONTROL_INSET_X).py(INLINE_GAP_TIGHT).gap(INLINE_GAP).items_start().rounded(RADIUS).child(place2(sign)).child(v_flex14().flex_1().min_w(0).child(div17().w_full().whitespace_normal().text_size(BODY).line_height(BODY_LINE).text_color(tone).child(words)).when(below !== null && below !== "", (el) => el.child(div17().w_full().whitespace_normal().text_size(META).text_color(t.muted).child(below)))).when(trailing !== null, (el) => el.child(trailing));
};
var trailingState = (t, word, at, now) => h_flex13().flex_none().h(BODY_LINE_PX).items_center().gap(INLINE_GAP_TIGHT).when(word !== null, (el) => el.child(word)).when(at !== null, (el) => el.child(div17().min_w(AGE_MIN).text_right().text_size(META).text_color(t.muted).child(relativeTime(at, now))));
var liveAgentRow = (t, s, now) => {
  const status = shownStatus(s);
  const label = statusLabel(status);
  const why = failureOf(s.session);
  const word = div17().flex_none().text_size(META).text_color(status === "idle" ? t.muted : t[STATUS_TONE[status]]).child(label);
  return lineRow(t, `issue-agent-${sessionKey(s.session)}`, toolTile(harnessVisual(s.session.harness, []).icon, LEAD_TILE), s.session.title || s.session.sessionId, why, t.foreground, trailingState(t, word, s.session.activeAt, now), s.address !== null ? () => peekSession(s) : null);
};
var endedAgentRow = (t, agent, now) => {
  const word = agent.activeAt !== null ? div17().flex_none().text_size(META).text_color(t.muted).child(agent.isArchived ? "Archived" : "Stopped") : null;
  const sign = agent.harness ? toolTile(harnessVisual(agent.harness, []).icon, LEAD_TILE) : div17().size(6).rounded_full().bg(t.dim);
  return lineRow(t, `issue-ended-${agent.environmentId}:${agent.sessionId}`, sign, agent.title || agent.sessionId, null, t.muted, trailingState(t, word, agent.activeAt, now), null);
};
var fileRow = (t, file, openArtifact) => {
  const below = `artifacts/${file.path}`;
  return lineRow(t, `issue-file-${file.path}`, fileGlyph(t, file.path), file.title, below, t.foreground, null, () => openArtifact(file.path));
};
var pullRow = (t, pull, pullMachine) => {
  const state = pullStateOf(pull);
  const iconName = state ? PULL_ICONS[state] : "pull-request";
  const color = state ? pullColor(t, state) : t.muted;
  const title = pull.known ? `${pull.known.title} #${pull.number}` : `Pull request #${pull.number}`;
  const word = state ? div17().flex_none().text_size(META).text_color(color).child(PULL_LABELS[state]) : null;
  return lineRow(t, `issue-pull-${pull.url}`, svg8(icon(iconName)).size(INLINE_ICON).flex_none().text_color(color), title, null, t.foreground, word, (cx) => {
    if (pullMachine !== undefined)
      showPanelPull(pull.url, pullMachine);
    else
      cx.open_url(pull.url);
  });
};
var externalRow = (t, url) => lineRow(t, `issue-link-${url}`, svg8(icon("link")).size(INLINE_ICON).flex_none().text_color(t.muted), url, null, t.foreground, null, (cx) => cx.open_url(url));
var barShell = (edge, t) => h_flex13().flex_none().w_full().min_h(TOOLBAR_HEIGHT).pl(edge?.kind === "back" ? 0 : CONTROL_INSET_X).flex_wrap().gap(INLINE_GAP).items_center().when(edge?.kind === "back", (el) => el.child(backButton(t, "issue-back", (cx) => edge.kind === "back" && edge.onBack(cx))));
var toggleControl = (edge, t) => edge?.kind === "toggle" ? listToggleButton(t, "issues-toggle-list", edge.shown, (cx) => edge.onToggle(cx)) : null;
var issuePageView = (t, ui) => {
  const { issue, edge, state, parts, now } = ui;
  const toggle = toggleControl(edge, t);
  const scope = edge === null ? "kept" : "list";
  if (issue === null) {
    const top = barShell(edge, t).px(PANEL_INSET).child(div17().flex_1()).when(toggle !== null, (el) => el.child(toggle));
    const note = ui.loadFailed ? ISSUES_NOT_LOADED : "Loading issue…";
    return v_flex14().id(`${scope}-page-${ui.ref.issueId}`).size_full().min_h(0).child(top).child(paneText(t, note));
  }
  const editing = state.editing?.issueId === issue.issueId && state.editingOnPage;
  const header = barShell(edge, t).child(issueStatusBadge(t, state, issue)).child(div17().flex_1().min_w(0).text_size(META).text_color(t.muted).child(`I-${issue.number}`)).child(h_flex13().flex_none().items_center().gap(INLINE_GAP).child(actionPill(t, "issue-page-start", "Start an agent", "Start an agent", false, state.away, () => startAgent(state, issue))).child(h_flex13().flex_none().items_center().gap(INLINE_GAP_TIGHT).child(iconButton(t, "issue-page-rename", "square-pen", "Rename", (cx) => state.startRename(issue, cx, true)).tooltip("Rename")).when(toggle !== null, (el) => el.child(toggle))));
  const titleEl = editing ? div17().w_full().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(Input3.new(state.rename).accessibility_label(`Rename I-${issue.number}`).h(HEADING_HEIGHT + 4).text_size(TITLE).text_color(t.foreground)) : div17().w_full().whitespace_normal().text_size(TITLE).font_semibold().text_color(t.foreground).child(issue.title);
  const when = `Changed ${relativeTime(issue.updatedAt, now)} · Made on ${fullDate(issue.createdAt)}`;
  const head = v_flex14().w_full().px(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).child(titleEl).child(div17().w_full().whitespace_normal().text_size(META).text_color(t.muted).child(when));
  const agentRows = parts.agents.map((s) => liveAgentRow(t, s, now));
  if (parts.ended.length > 0) {
    const count = parts.ended.length;
    const endedLabel = `${count} ended`;
    agentRows.push(button(`issue-ended-toggle-${issue.issueId}`, endedLabel).w_full().h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).text_size(BODY).text_color(t.muted).cursor_pointer().hover((el) => el.bg(t.hover).text_color(t.foreground)).on_click((_e, cx) => ui.toggleEnded(cx)).child(place2(chevron(ui.endedOpen).text_color(t.dim))).child(endedLabel));
    if (ui.endedOpen) {
      for (const ended of parts.ended)
        agentRows.push(endedAgentRow(t, ended, now));
    }
  }
  const sections = [
    section(t, "Agents", null, agentRows),
    section(t, "File", "Files", parts.files.map((file) => fileRow(t, file, ui.openArtifact))),
    section(t, "Pull request", "Pull requests", parts.pulls.map((pull) => pullRow(t, pull, ui.pullMachine))),
    section(t, "Link", "Links", parts.links.map((url) => externalRow(t, url)))
  ].filter((each) => each !== null);
  const body = v_flex14().w_full().max_w(READ_MAX).gap(SECTION_GAP * 2).pt(INLINE_GAP_TIGHT).pb(SECTION_GAP * 2).child(head).children(sections).when(sections.length === 0, (el) => el.child(readable("issue-page-empty", "No agent, file or pull request yet.").px(CONTROL_INSET_X).text_size(BODY).text_color(t.muted)));
  return v_flex14().id(`${scope}-page-${issue.issueId}`).size_full().min_h(0).px(PANEL_INSET).pb(PANEL_INSET).child(header).child(v_flex14().id(`issue-page-${issue.issueId}`).flex_1().min_h(0).overflow_y_scrollbar().child(body));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issues-panel.ts
var highlighted = (t, text, active) => {
  if (!text.matches.length)
    return div18().min_w(0).truncate().child(text.value);
  const parts = [];
  let from = 0;
  for (const { start, end, index } of text.matches) {
    if (start > from)
      parts.push(div18().min_w(0).truncate().child(text.value.slice(from, start)));
    parts.push(div18().flex_none().bg(t.selection).when(index === active, (el) => el.bg(t.accent).text_color(t.accent_foreground)).child(text.value.slice(start, end)));
    from = end;
  }
  return h_flex14().min_w(0).overflow_hidden().children(parts).child(div18().min_w(0).truncate().child(text.value.slice(from)));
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
  const mark = target.type === "session" ? div18().size(6).rounded_full().flex_none().bg(target.session ? t[STATUS_TONE[shownStatus(target.session)]] : t.dim) : svg9(icon(target.type === "pr" ? "pull-request" : "file-text")).size(INLINE_ICON).flex_none();
  const link = button(id, name).disabled(!enabled).h(HIT_BOX).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().min_w(0).max_w_full().rounded_full().border_1().border_color(t.border).text_size(META).text_color(t.muted).tooltip(note ? label.value + " · " + note : label.value).when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(hoverOnGround(t)).text_color(t.foreground))).child(mark).child(highlighted(t, label, ui.issues.match));
  return link.on_click((_, cx) => {
    cx.stop_propagation();
    open(target, ui, cx);
  });
};
var issueCard = (t, row, ui, board, selectedIssueId) => {
  const { issue, title, subtitle, chips } = row;
  const state = ui.issues;
  const closed = isClosedIssue(issue.status);
  const editing = state.editing?.issueId === issue.issueId && !state.editingOnPage;
  const pointed = board ? hoverOnGround(t) : t.hover;
  const selected = selectedIssueId === issue.issueId;
  const issueName = `I-${issue.number}`;
  const name = controlName(issueName, issue.title);
  const label = v_flex15().flex_1().min_w(0).justify_center().text_size(BODY).when(closed, (el) => el.text_color(t.muted)).child(div18().when(closed, (el) => el.line_through()).child(highlighted(t, title, state.match))).when(!!subtitle, (el) => el.child(readableLine("subtitle", subtitle).text_size(META).text_color(t.muted)));
  const links = h_flex14().min_w(0).flex_wrap().gap(INLINE_GAP_TIGHT).when(!board, (el) => el.max_w_3_5().justify_end()).children(namedChips(row).map((link, i) => chip(t, "issue-chip-" + issue.issueId + "-" + i, link, ui)));
  const body = h_flex14().items_center().gap(INLINE_GAP_TIGHT).child(issueStatus(t, state, issue)).child(editing ? div18().flex_1().min_w(0).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(Input4.new(state.rename).accessibility_label(controlName("Rename", issueName)).h(HEADING_HEIGHT).text_size(BODY).text_color(t.foreground)) : label).when(!editing && !board && selectedIssueId === null && chips.length > 0, (el) => el.child(links));
  const id = "issue-" + issue.issueId;
  const rowControl = editing ? v_flex15().id(id).role("group") : button(id, name).selected(selected).flex_col().items_stretch().cursor_pointer().on_click((event, cx) => {
    ui.openListIssue(issue, event.click_count === 2);
    cx.notify();
  });
  const card = rowControl.w_full().min_w(0).flex_none().justify_center().min_h(subtitle ? 58 : 42).gap(2).px(CONTROL_INSET_X).py(board ? CARD_INSET_X : INLINE_GAP_TIGHT).rounded(RADIUS).text_color(t.foreground).when(board, (el) => el.bg(t.background).border_1().border_color(t.border)).when(selected, (el) => el.bg(hoverFill(t))).when(!selected && state.marked === issue.issueId, (el) => el.bg(pointed)).hover((el) => el.bg(selected ? hoverFill(t) : pointed)).tooltip("I-" + issue.number + " · " + issue.title + " · " + relativeTime(issue.updatedAt, ui.now)).child(body).when(board && !editing && chips.length > 0, (el) => el.child(links));
  return issueMenu(t, state, issue, card);
};
var heading = (t, g, ui, board) => button("issues-" + g.key, "Toggle", issueLabel(g.status)).flex_none().h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).hover((s) => s.bg(hoverFill(t))).cursor_pointer().on_click((_, cx) => ui.toggleGroup(g.key, cx)).when(!board, (el) => el.child(iconPlace(chevron(!g.folded).text_color(t.dim)))).child(iconPlace(statusIcon(t, g.status, INLINE_ICON))).child(countedLabel(t, issueLabel(g.status), String(g.count))).when(board && !g.folded, (el) => el.child(div18().flex_1()).child(svg9(icon("eye")).size(INLINE_ICON).text_color(t.muted)));
var list = (t, groups, ui, selectedIssueId, active) => {
  const children = [];
  for (const g of groups) {
    children.push(heading(t, g, ui, false));
    if (g.folded)
      continue;
    for (const row of g.rows) {
      if (active === row.issue.issueId)
        ui.issues.scroll.scroll_to_item(children.length);
      children.push(issueCard(t, row, ui, false, selectedIssueId));
    }
  }
  return v_flex15().id("issues-list").role("list").flex_1().min_h(0).gap(2).overflow_y_scrollbar().track_scroll(ui.issues.scroll).children(children);
};
var board = (t, groups, ui, active) => {
  const folded = groups.filter((g) => g.folded);
  const visible = groups.filter((g) => !g.folded);
  return h_flex14().id("issues-board").role("group").flex_1().min_h(0).min_w(0).overflow_scrollbar().track_scroll(ui.issues.scroll).gap(SECTION_GAP).items_start().children(visible.map((g, index) => {
    const scroll = ui.issues.columns.get(g.status);
    const at = g.rows.findIndex((r) => r.issue.issueId === active);
    if (at >= 0) {
      ui.issues.scroll.scroll_to_item(index);
      scroll.scroll_to_item(at);
    }
    return v_flex15().w(COLUMN_WIDTH + 48).flex_none().max_h_full().p(CARD_STACK_GAP).rounded(CARD_RADIUS).bg(t.hover).child(heading(t, g, ui, true)).child(v_flex15().id("issues-cards-" + g.status).min_h(0).gap(CARD_STACK_GAP).overflow_y_scrollbar().track_scroll(scroll).children(g.rows.map((r) => issueCard(t, r, ui, true, null))));
  })).when(folded.length > 0, (el) => el.child(v_flex15().w(COLUMN_WIDTH).flex_none().gap(CARD_STACK_GAP).children(folded.map((g) => heading(t, g, ui, true)))));
};
var newIssue = ({ issues: { projectId, environmentId } }) => {
  openOverlay5({
    mod: "vibest-new-issue",
    kind: "dialog",
    width: 360,
    height: 112,
    props: { projectId, environmentId }
  });
};
var toolbar = (t, ui, allowBoardToggle) => {
  const state = ui.issues;
  return h_flex14().flex_none().h(CARD_ROW_HEIGHT).gap(INLINE_GAP_TIGHT).items_center().child(h_flex14().flex_1().max_w(320).min_w(0).h(32).px(12).items_center().gap(INLINE_GAP_TIGHT).rounded(CARD_RADIUS).border_1().border_color(t.border).text_size(META).text_color(t.muted).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(button("issues-search", "Search issues").size(INLINE_ICON).flex_none().on_click(() => state.search.focus()).child(svg9(icon("search")).size(INLINE_ICON))).child(Input4.new(state.search).accessibility_label("Search issues").flex_1().min_w(0).h_full().text_size(BODY).text_color(t.foreground)).when(state.search.value() !== "", (el) => el.child(readable("match-count", state.count ? state.match + 1 + " of " + state.count : "0 of 0").flex_none()).child(iconButton(t, "issues-clear", "x", "Clear issue search", (cx) => {
    state.search.set_value("");
    state.search.focus();
    cx.notify();
  })))).child(div18().flex_grow(1)).child(statusFilter(t, state)).when(allowBoardToggle, (el) => el.child(iconButton(t, "issues-view", ui.issueFilter.view === "board" ? "view-list" : "view-board", ui.issueFilter.view === "board" ? "Show issue list" : "Show issue board", (cx) => ui.toggleIssuesView(cx)))).child(iconButton(t, "issues-new", "plus", "New issue", () => newIssue(ui)));
};
var issueDetailBody = (t, ref, bundle, ui, edge) => {
  const issue = bundle?.issues.find((each) => each.issueId === ref.issueId) ?? null;
  const state = ui.issues;
  const parts = issue ? issueParts(issue, {
    live: state.details.live,
    past: state.details.past,
    headings: state.details.headings,
    pulls: ui.ready.knownPulls
  }) : { agents: [], ended: [], files: [], pulls: [], links: [] };
  return issuePageView(t, {
    ref,
    issue,
    loading: bundle?.loading ?? true,
    loadFailed: bundle?.loadFailed ?? false,
    state,
    parts,
    edge,
    endedOpen: state.endedOpen.has(ref.issueId),
    pullMachine: state.pullMachine,
    now: ui.now,
    toggleEnded: (cx) => {
      if (!state.endedOpen.delete(ref.issueId))
        state.endedOpen.add(ref.issueId);
      cx.notify();
    },
    openArtifact: ui.openArtifact
  });
};
var issuesListPane = (t, bundle, ui, forcedList, selectedIssueId) => {
  const state = ui.issues;
  const issues = bundle?.issues ?? [];
  const filter = forcedList ? { ...ui.issueFilter, view: "list" } : ui.issueFilter;
  const { groups, hits } = issueResults(issues, state.details, filter);
  state.count = hits.length;
  if (state.match >= state.count)
    state.match = 0;
  const active = state.reveal ? state.marked ?? hits[state.match]?.issueId : undefined;
  state.reveal = false;
  const body = v_flex15().flex_1().min_h(0).size_full().px(PANEL_INSET).pb(PANEL_INSET).gap(CARD_STACK_GAP).text_size(BODY).text_color(t.muted).when(!!bundle?.loadFailed, (el) => el.child(readable("load-error", ISSUES_NOT_LOADED).text_size(BODY)));
  if (!issues.length) {
    if (bundle?.loadFailed)
      return body;
    if (!bundle?.loadedAt)
      return body.child(readable("loading", "Loading issues…"));
    return body.items_center().justify_center().child(readable("empty", "Nothing to track yet").text_size(TITLE).font_semibold().text_color(t.foreground)).child(readable("empty-help", "Ask your agent to create an issue and track its progress here.").px(CARD_INSET_X).text_center()).child(actionPill(t, "issues-new", "New issue", "New issue", true, false, () => newIssue(ui)));
  }
  body.child(toolbar(t, ui, !forcedList));
  if (!groups.some((g) => g.count))
    return body.child(readable("no-hits", "No matching issues").px(CONTROL_INSET_X));
  return body.child(!forcedList && filter.view === "board" ? board(t, groups, ui, active) : list(t, groups, ui, selectedIssueId, active));
};
var issuesBody = (t, group, member, bundle, ui) => {
  if (!group || !member)
    return noProject(t);
  const openRef = ui.openIssue;
  if (openRef === null)
    return issuesListPane(t, bundle, ui, false, null);
  if (isNarrowList(ui.width)) {
    return issueDetailBody(t, openRef, bundle, ui, {
      kind: "back",
      onBack: (cx) => {
        listBackPanel("issues");
        cx.notify();
      }
    });
  }
  const shown = ui.issuesListShown;
  const detail = issueDetailBody(t, openRef, bundle, ui, {
    kind: "toggle",
    shown,
    onToggle: (cx) => {
      toggleListPanel("issues");
      cx.notify();
    }
  });
  const side = shown ? issuesListPane(t, bundle, ui, true, openRef.issueId) : null;
  return besideLayout("issues-beside", detail, side, ui.width, ui.issues.listWidth, (width, cx) => {
    ui.issues.listWidth = width;
    cx.notify();
  });
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/notes-panel.ts
import { v_flex as v_flex16 } from "gpui-base";
var LOAD_FAILED = "Couldn't load notes";
var notesBody = (t, member, bundle) => {
  if (!member)
    return noProject(t);
  if (bundle?.notes) {
    return v_flex16().flex_1().min_h(0).when(bundle.loadFailed, (el) => el.child(readable("notes-failed", LOAD_FAILED).px(PANEL_INSET).text_size(BODY).text_color(t.muted))).child(button("notes", bundle.notes).role("label").tab_stop(false).size_full().child(markdownView(`notes-${bundle.memberKey}`, bundle.notes, t.foreground, BODY, 10)));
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
import { h_flex as h_flex17, v_flex as v_flex18 } from "gpui-base";
import { div as div21, svg as svg11 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/ready-panel.ts
import { h_flex as h_flex16, v_flex as v_flex17 } from "gpui-base";
import { div as div20, svg as svg10 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/changed-file.ts
import { h_flex as h_flex15 } from "gpui-base";
import { div as div19 } from "gpui-kit";
var lineCounts2 = (t, el, add, del) => el.when(add > 0, (row) => row.child(div19().flex_none().text_size(META).text_color(t.done).child(`+${add}`))).when(del > 0, (row) => row.child(div19().flex_none().text_size(META).text_color(t.ansi1).child(`−${del}`)));

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/ready-panel.ts
var LEAD_TILE2 = 18;
var many = (count, singular) => count === 1 ? `1 ${singular}` : `${count} ${singular}s`;
var part2 = (t, id, label) => button(id, label).h(HIT_BOX).px(6).rounded(MENU_ITEM_RADIUS).gap(INLINE_GAP_TIGHT).items_center().text_size(META).text_color(t.muted).cursor_pointer().hover((el) => el.bg(hoverFill(t)).text_color(t.foreground));
var pullMark = (t, pull) => {
  const state = pullStateOf(pull);
  const name = state ? PULL_ICONS[state] : "pull-request";
  const color = state ? pullColor(t, state) : t.muted;
  return svg10(icon(name)).size(INLINE_ICON).flex_none().text_color(color);
};
var changesPart = (t, id, session, totals, ui) => {
  const label = many(totals.files, "file");
  return lineCounts2(t, part2(t, id, label).on_click((_e, cx) => {
    cx.stop_propagation();
    ui.openChanges(session);
  }).child(label), totals.add, totals.del);
};
var pullPart = (t, id, pull, pullMachine) => {
  const state = pullStateOf(pull);
  const label = state ? `#${pull.number} ${PULL_LABELS[state]}` : `#${pull.number}`;
  const title = pull.known?.title ?? pull.url;
  return part2(t, id, label).tooltip(title).on_click((_e, cx) => {
    cx.stop_propagation();
    if (pullMachine !== undefined)
      showPanelPull(pull.url, pullMachine);
    else
      cx.open_url(pull.url);
  }).child(pullMark(t, pull)).child(label);
};
var docPart = (t, id, doc, ui) => {
  const name = fileName(doc.path);
  return part2(t, id, name).tooltip(doc.path).on_click((_e, cx) => {
    cx.stop_propagation();
    ui.openArtifact(doc.path);
  }).child(fileGlyph(t, doc.path)).child(name);
};
var issuePart = (t, id, issue, withIcon, ui) => {
  const name = `I-${issue.number}`;
  return part2(t, id, name).tooltip(issue.title).on_click((_e, cx) => {
    cx.stop_propagation();
    ui.openIssue(issue);
  }).when(withIcon, (el) => el.child(statusIcon(t, issue.status, INLINE_ICON))).child(name);
};
var childRow = (t, child, ui) => {
  const s = child.session;
  const key = sessionKey(s.session);
  const totals = ui.hasChanges(s) ? ui.workOf(s)?.totals : undefined;
  const files = totals && totals.files > 0 ? totals : null;
  const label = s.session.title || "Agent";
  const base = s.address !== null ? button(`ready-kid-${key}`, label).cursor_pointer().on_click((_e, cx) => {
    cx.stop_propagation();
    peekSession(s);
  }) : h_flex16().id(`ready-kid-${key}`);
  return base.w_full().h(HEADING_HEIGHT).px(6).rounded(MENU_ITEM_RADIUS).gap(INLINE_GAP).items_center().hover((el) => el.bg(hoverFill(t))).child(toolTile(harnessVisual(s.session.harness, []).icon, CHROME_ICON)).child(div20().when(child.reply === null, (el) => el.flex_1()).min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(label)).when(child.reply !== null, (el) => el.child(div20().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(child.reply))).when(files !== null, (el) => el.child(lineCounts2(t, h_flex16().flex_none().items_center().gap(INLINE_GAP_TIGHT).child(div20().text_size(META).text_color(t.muted).child(many(files.files, "file"))), files.add, files.del)));
};
var agentRow = (t, agent, ui) => {
  const s = agent.session;
  const key = sessionKey(s.session);
  const group = [s, ...agent.children.map((child) => child.session)];
  const title = s.session.title || "Agent";
  const age = relativeTime(s.session.activeAt, ui.now);
  const lead = h_flex16().w(LEAD_TILE2).h(BODY_LINE_PX).flex_none().items_center().justify_center().child(toolTile(harnessVisual(s.session.harness, []).icon, LEAD_TILE2));
  const head = h_flex16().w_full().h(BODY_LINE_PX).items_center().gap(6).child(div20().min_w(0).truncate().text_size(BODY).font_medium().text_color(t.foreground).child(title)).child(div20().flex_none().text_size(META).text_color(t.muted).child(age));
  const wordsBox = s.address !== null ? button(`ready-open-${key}`, title).flex_col().items_stretch().cursor_pointer().on_click((_e, cx) => {
    ui.dismiss(group, cx);
    peekSession(s);
  }) : v_flex17().id(`ready-open-${key}`);
  const words = wordsBox.w_full().pl(6).pr(HIT_BOX + INLINE_GAP).rounded(MENU_ITEM_RADIUS).child(head).when(agent.reply !== null, (el) => el.child(div20().w_full().whitespace_normal().text_size(BODY).line_height(BODY_LINE).text_color(t.foreground).child(agent.reply)));
  const work = ui.workOf(s);
  const parts = [];
  if (ui.hasChanges(s) && work && work.totals.files > 0) {
    parts.push(changesPart(t, `ready-changes-${key}`, s, work.totals, ui));
  }
  const pull = agentPull(s.branch, work?.branch, work?.base, agent.issues, ui.knownPulls);
  if (pull !== null)
    parts.push(pullPart(t, `ready-pull-${key}`, pull, ui.pullMachine));
  for (const doc of agent.documents) {
    parts.push(docPart(t, `ready-doc-${key}-${doc.path}`, doc, ui));
  }
  for (const issue of agent.issues) {
    parts.push(issuePart(t, `ready-issue-${key}-${issue.issueId}`, issue, true, ui));
  }
  const isOpen = ui.unfolded.has(key);
  if (agent.children.length > 0) {
    const label = many(agent.children.length, "agent");
    parts.push(part2(t, `ready-agents-${key}`, label).on_click((_e, cx) => {
      cx.stop_propagation();
      ui.toggleHelpers(key, cx);
    }).child(chevron(isOpen).text_color(t.muted)).child(label));
  }
  const body = v_flex17().flex_1().min_w(0).child(words).when(parts.length > 0, (el) => el.child(h_flex16().w_full().flex_wrap().gap(INLINE_GAP_TIGHT).pt(INLINE_GAP_TIGHT).children(parts))).when(isOpen && agent.children.length > 0, (el) => el.child(v_flex17().id(`ready-kids-${key}`).w_full().pt(2).children(agent.children.map((child) => childRow(t, child, ui)))));
  return h_flex16().id(`ready-agent-${key}`).relative().w_full().items_start().gap(2).p(INLINE_GAP).rounded(RADIUS).hover((el) => el.bg(t.hover)).on_hover((over, cx) => ui.hover(over ? key : ui.hovered === key ? null : ui.hovered, cx)).child(lead).child(body).when(ui.hovered === key, (el) => el.child(div20().absolute().top(CARD_PART_GAP).right(6).child(iconButton(t, `ready-seen-${key}`, "check", "Mark as seen", (cx) => ui.dismiss(group, cx)).tooltip("Mark as seen"))));
};
var issueRow2 = (t, issue, ui) => {
  const title = issue.title || `I-${issue.number}`;
  const lead = h_flex16().w(LEAD_TILE2).h(BODY_LINE_PX).flex_none().items_center().justify_center().child(statusIcon(t, issue.status, CHROME_ICON));
  const parts = [
    issuePart(t, `ready-issue-number-${issue.issueId}`, issue, false, ui),
    ...issuePulls(issue, ui.knownPulls).map((pull) => pullPart(t, `ready-issue-pull-${issue.issueId}-${pull.number}`, pull, ui.pullMachine))
  ];
  const body = v_flex17().flex_1().min_w(0).child(button(`ready-issue-open-${issue.issueId}`, title).flex_col().items_stretch().w_full().pl(6).rounded(MENU_ITEM_RADIUS).cursor_pointer().on_click(() => ui.openIssue(issue)).child(div20().w_full().whitespace_normal().text_size(BODY).line_height(BODY_LINE).text_color(t.foreground).child(title))).child(h_flex16().w_full().flex_wrap().gap(INLINE_GAP_TIGHT).pt(INLINE_GAP_TIGHT).children(parts));
  return h_flex16().id(`ready-issue-row-${issue.issueId}`).w_full().items_start().gap(2).p(INLINE_GAP).rounded(RADIUS).hover((el) => el.bg(t.hover)).child(lead).child(body);
};
var readySection = (t, ui) => {
  const { agents, issues } = ui.ready;
  if (agents.length === 0 && issues.length === 0)
    return null;
  return v_flex17().id("overview-to-review").flex_none().w_full().gap(CARD_STACK_GAP).child(sectionLabel("Ready to review", t.done)).children(agents.map((agent) => agentRow(t, agent, ui))).children(issues.map((issue) => issueRow2(t, issue, ui)));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/overview-panel.ts
var jump = (t, tab, label) => button(`overview-${tab}`, "Show", label).h(HEADING_HEIGHT).items_center().text_size(BODY).text_color(t.muted).hover((el) => el.text_color(t.foreground)).cursor_pointer().on_click(() => showPanelTab(tab)).child(label);
var elsewhere = (t, working, openIssues) => h_flex17().flex_none().px(CARD_INSET_X).gap(INLINE_GAP).items_center().when(working > 0, (el) => el.child(jump(t, "agents", `${working} working`))).when(working > 0 && openIssues > 0, (el) => el.child(div21().text_size(BODY).text_color(t.muted).child("·"))).when(openIssues > 0, (el) => el.child(jump(t, "issues", openIssues === 1 ? "1 open issue" : `${openIssues} open issues`)));
var DETAIL_ROW = 28;
var detailRow = (t, id, glyph, value, detail, open, tip = null) => {
  const row = open === null ? h_flex17().id(`context-${id}`) : button(`context-${id}`, "Show", value).cursor_pointer().hover((el) => el.bg(t.hover)).on_click(open);
  return row.flex_none().h(DETAIL_ROW).px(CARD_INSET_X - CARD_PART_GAP).rounded(MENU_ITEM_RADIUS).gap(INLINE_GAP).items_center().child(glyph).child(readableLine(`context-${id}-value`, value).flex_1().text_size(BODY).text_color(t.foreground).when(tip !== null, (el) => el.tooltip(tip))).child(detail);
};
var detailIcon = (t, iconName) => svg11(icon(iconName)).size(INLINE_ICON).flex_none().text_color(t.muted);
var dimText = (t, text) => div21().flex_none().text_size(META).text_color(t.muted).child(text);
var lineCounts3 = (t, add, del) => h_flex17().flex_none().gap(INLINE_GAP_TIGHT).text_size(META).when(add > 0, (el) => el.child(div21().text_color(t.ansi2).child(`+${add}`))).when(del > 0, (el) => el.child(div21().text_color(t.ansi1).child(`−${del}`)));
var contextSection = (t, group, tile, member, work, state) => {
  const root = member.project.project.directory;
  const directory = work.where?.directory ?? root;
  const folder = shortFolder(directory, root);
  const c = work.context;
  const environment = state.environments.find((each) => each.environmentId === member.environmentId);
  const comingBack = environment?.here === undefined || hcMachine(environment) !== undefined;
  const unavailable = isDisconnected(state, member.environmentId) || member.machine === undefined && !comingBack;
  const pending = unavailable ? "Folder unavailable" : work.failed ? "Not a git checkout" : "Loading…";
  return raisedSurface(t, v_flex18().id("overview-context").flex_none().p(CARD_PART_GAP)).when(group !== undefined && tile !== null, (el) => el.child(detailRow(t, "project", tile, fullName(group), dimText(t, ""), null))).child(detailRow(t, "machine", detailIcon(t, member.machine === null ? "monitor" : "server"), member.label ?? "This computer", dimText(t, ""), null)).when(group === undefined || folder !== group.label, (el) => el.child(detailRow(t, "folder", detailIcon(t, "folder"), folder, dimText(t, directory === root ? "" : "worktree"), null, directory))).when(hasRepositories(member), (el) => el.child(detailRow(t, "branch", detailIcon(t, "git-branch"), c ? branchLabel(c) : pending, dimText(t, c ? syncLabel(c) : ""), null, c ? branchLabel(c) : null))).when(c !== null, (el) => el.child(detailRow(t, "changes", detailIcon(t, "git-compare"), changesLabel(c), lineCounts3(t, c.add, c.del), () => showPanelChanges())));
};
var overviewBody = (t, shown, member, bundle, state, now, ui) => {
  const unknown = overviewUnknown(member, bundle);
  if (unknown !== "")
    return paneText(t, unknown);
  const group = shown?.group;
  const issues = bundle?.issues ?? [];
  const working = group ? workingAgentCount(groupAgents(group, shown.top), ui.attention) : 0;
  const openIssues = openIssueCount(issues);
  const children = [];
  if (member !== null)
    children.push(contextSection(t, group, ui.projectTile, member, ui.work, state));
  if (bundle?.loadFailed)
    children.push(readable("load-error", ISSUES_NOT_LOADED).text_size(BODY).text_color(t.muted));
  const ready = readySection(t, ui.ready);
  if (ready !== null)
    children.push(ready);
  if (working > 0 || openIssues > 0)
    children.push(elsewhere(t, working, openIssues));
  const base = children.length;
  const rendered = ui.overviewAttention.render(t, state, ui.groups, group, now, ui.overviewVisible);
  for (const el of rendered.elements)
    children.push(el);
  const headingIndex = rendered.headingOffset === null ? null : base + rendered.headingOffset;
  const cardIndexes = new Map;
  for (const [key, offset] of rendered.cardOffsets)
    cardIndexes.set(key, base + offset);
  const scrollTarget = ui.overviewAttention.selection.takeScrollIndex(headingIndex, cardIndexes, (key) => ui.overviewAttention.isFormLoading(key));
  if (scrollTarget !== null)
    ui.overviewScroll.scroll_to_item(scrollTarget);
  return v_flex18().id("overview").flex_1().min_h(0).px(PANEL_INSET).pb(PANEL_INSET).gap(SECTION_GAP).overflow_y_scrollbar().track_scroll(ui.overviewScroll).children(children);
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/view.ts
var inspectorBody = (t, shown, member, bundle, state, now, ui) => {
  if (ui.keptIssue !== null)
    return issueDetailBody(t, ui.keptIssue, bundle, ui, null);
  switch (ui.tab) {
    case "overview":
      return overviewBody(t, shown, member, bundle, state, now, ui);
    case "agents":
      return agentsBody(t, shown, state, now, ui);
    case "issues":
      return issuesBody(t, shown?.group, member, bundle, ui);
    case "library":
      return ui.library.body(t, shown ? fullName(shown.group) : undefined, member, bundle, ui.flipped, ui.toggleGroup, {
        openDoc: ui.openLibraryDoc,
        listShown: ui.libraryListShown,
        width: ui.width,
        onFocus: ui.onDocFocus,
        openFile: ui.openListDoc,
        onPress: ui.onMouseDown
      });
    case "notes":
      return notesBody(t, member, bundle);
  }
};
var panelNote = (t, note) => div22().h(ROW_HEIGHT).px(PANEL_INSET).flex_none().truncate().text_size(BODY).text_color(t.muted).child(note);
var inspectorView = (t, shown, member, bundle, state, now, ui) => {
  return v_flex19().id("agents").size_full().min_h(0).overflow_hidden().on_size_change((size, cx) => ui.resize(size.width, cx)).track_focus(ui.handle).on_mouse_down("left", (e, cx) => {
    ui.onMouseDown(e, cx);
  }).on_key_down((e, cx) => ui.onKeyDown(e, cx)).child(inspectorBody(t, shown, member, bundle, state, now, ui)).when(ui.keptIssue === null && ui.tab === "agents" && state.note !== "", (el) => el.child(panelNote(t, state.note)));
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
  overviewAttention;
  overviewScroll;
  tiles;
  handle;
  reads;
  activeMember;
  seenChange;
  seenMachine;
  seenShown;
  width;
  earlierRaw;
  earlierFor;
  earlierRead;
  earlierShown;
  earlierTop;
  openingEarlier;
  reviewWork;
  reviewPulls;
  recentOpen;
  activeListTab;
  markedSeen;
  unfoldedReady;
  hoveredReady;
  init(_props, cx) {
    this.now = Date.now();
    this.feed = new SharedVibestState;
    this.cx = cx;
    this.handle = cx.focus_handle();
    this.tab = "overview";
    this.library = new Library(cx.focus_handle());
    this.work = new WorkContextState(readWorkContext);
    this.issues = new IssueState(cx);
    this.overviewAttention = new OverviewAttention(cx, this.feed);
    this.overviewScroll = ScrollHandle2.new();
    this.tiles = new ProjectTiles(cx);
    this.reads = new ProjectReads({
      snapshot: projectSnapshot,
      mayRead: (member) => mayRead(this.feed.state, this.feed.harnesses, member)
    });
    this.activeMember = null;
    this.seenChange = 0;
    this.seenMachine = undefined;
    this.seenShown = 0;
    this.width = 0;
    this.earlierRaw = [];
    this.earlierFor = null;
    this.earlierRead = null;
    this.earlierShown = 0;
    this.earlierTop = null;
    this.openingEarlier = null;
    this.reviewWork = new ReviewWork(readReviewWork);
    this.reviewPulls = new ReviewPulls(githubPullReader(exec6));
    this.recentOpen = new RecentListOpen;
    this.activeListTab = null;
    this.markedSeen = new Map;
    this.unfoldedReady = new Set;
    this.hoveredReady = null;
    if (checking6())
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
    this.overviewAttention.close();
    this.overviewScroll.release();
    this.issues.close();
    this.library.close();
    this.handle.release();
  }
  onKeyDown(e, cx) {
    this.recentOpen.clearPress();
    if (e.key === "escape" && this.issues.editing) {
      this.issues.editing = null;
      this.issues.editingOnPage = false;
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
  readEarlier(group, force) {
    const members = group.members.filter((m) => mayRead(this.feed.state, this.feed.harnesses, m));
    const liveIds = group.sessions.map((s) => sessionKey(s.session)).sort().join(",");
    const wanted = `${group.key} ${members.map(memberKeyOf).sort().join(",")} ${liveIds}`;
    if (!force && this.earlierRead === wanted)
      return;
    if (this.earlierFor !== group.key)
      this.earlierRaw = [];
    this.earlierFor = group.key;
    this.earlierRead = wanted;
    this.cx.spawn(async (task) => {
      const lists = await Promise.all(members.map((m) => projectStoppedSessions(m.project.project.projectId, m.environmentId).catch(() => [])));
      if (this.earlierRead === wanted)
        this.earlierRaw = lists.flat();
      task.notify();
    });
  }
  openEarlier(session) {
    const ref = { environmentId: session.environmentId, sessionId: session.sessionId };
    this.openingEarlier = ref;
    this.cx.spawn(async (task) => {
      const launched = await launch(session.projectId, { sessionId: session.sessionId, runtime: "hc", focus: false }, session.environmentId).catch(() => null);
      if (launched === null) {
        if (this.openingEarlier !== null && sameSession(this.openingEarlier, ref))
          this.openingEarlier = null;
        notify5({ title: "Couldn't open the agent", level: "error" });
      }
      task.notify();
    });
  }
  openListItem(tab, file, keep) {
    if (keep)
      this.recentOpen.clear();
    else
      this.recentOpen.record(tab, file);
    showPanelFile(file, keep);
  }
  onMouseDown(e, cx) {
    const kept = this.recentOpen.take(this.activeListTab, e.position);
    if (kept !== null) {
      showPanelFile(kept, true);
      cx.notify();
      return true;
    }
    this.recentOpen.notePress(e.position);
    this.handle.focus();
    setPanelFocus("agents", true);
    cx.notify();
    return false;
  }
  render() {
    const state = this.feed.state;
    const { chosen, member, key: nextKey, groups, sessions } = panelProject(state);
    const panel = readPanel(nextKey, member);
    const tab = panel.active;
    const keptIssue = visibleDoc(panel)?.issue ?? null;
    const openIssue = listOpen(panel, "issues")?.issue ?? null;
    const openLibraryDoc = listOpen(panel, "library");
    const previousKey = this.activeMember ? memberKeyOf(this.activeMember) : null;
    const inspector = isInspectorTab(tab) ? tab : this.tab;
    const shownAt = panelShownAt();
    const opened = this.tab !== inspector || shownAt !== this.seenShown;
    this.tab = inspector;
    this.seenShown = shownAt;
    this.activeListTab = keptIssue === null && (this.tab === "issues" || this.tab === "library") ? this.tab : null;
    this.activeMember = member;
    const canRead = !checking6() && member !== null && mayRead(state, this.feed.harnesses, member);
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
    const showingIssues = (keptIssue !== null || this.tab === "issues") && panelShows("agents");
    const folds = !checking6() && showingIssues && bundle ? this.issues.follow(bundle, panel) : panel.flipped;
    if (!showingIssues)
      this.issues.marked = null;
    const query = this.tab === "issues" ? this.issues.search.value().trim() : "";
    const { statuses } = this.issues;
    const narrowed = this.tab === "issues" && isNarrowed({ query, statuses });
    const flipped = narrowed ? this.issues.searchFolds : new Set(folds);
    const issueFilter = { query, flipped, view: panel.issuesView, statuses };
    if (!checking6() && this.openingEarlier !== null) {
      const resumed = sessions.find((s) => sameSession(s.session, this.openingEarlier) && s.address !== null);
      if (resumed) {
        this.openingEarlier = null;
        peekSession(resumed);
      }
    }
    const topKey = chosen?.top ? `${chosen.group.key}:${sessionKey(chosen.top.session)}` : null;
    if (topKey !== this.earlierTop) {
      this.earlierTop = topKey;
      this.earlierShown = 0;
    }
    if (!checking6() && this.tab === "agents" && chosen && panelShows("agents")) {
      this.readEarlier(chosen.group, opened);
    }
    const agents = this.tab === "agents" ? agentRows(chosen?.top ?? null, steadyAgents(projectRows(chosen?.group), bundle?.issues ?? []), pinnedTerminals(terminals3()), flipped) : [];
    const earlier = this.tab === "agents" && chosen?.top ? endedAgentsUnder(chosen.group.sessions.map((s) => s.session), this.earlierRaw, chosen.top.session) : [];
    if (!checking6()) {
      const focused = this.handle.is_focused() || this.library.focused || this.issues.inputFocused || this.overviewAttention.inputFocused;
      if (showingIssues && bundle && member) {
        this.issues.sync(member, bundle, state, canRead, issueFilter, focused, keptIssue ?? openIssue);
      }
      setPanelFocus("agents", focused);
      const issues = bundle ? openIssueCount(bundle.issues) : 0;
      if (panel.badges.issues !== issues)
        updatePanel({ badges: { ...panel.badges, issues } }, nextKey);
    }
    const overviewShown = keptIssue === null && this.tab === "overview" && panelShows("agents");
    if (overviewShown) {
      if (!checking6() && chosen)
        this.tiles.find([chosen.group]);
      const focus = focusedVibestSession(groups, sessions, panes4());
      const session = focus !== null && focus.group.key === chosen?.group.key ? focus.session : chosen?.top ?? null;
      const directory = session !== null && session.session.environmentId === member?.environmentId ? session.session.directory : member?.project.project.directory;
      this.work.follow(member && member.machine !== undefined && directory ? { directory, on: member.machine, git: hasRepositories(member) } : null, this.cx);
    } else if (!checking6()) {
      this.overviewAttention.leave();
      this.reviewWork.leave();
    }
    this.pruneMarkedSeen(sessions);
    const ready = overviewShown && chosen && bundle && !bundle.loading ? readyToReview(chosen.group.sessions, bundle.issues, this.feed.replies, (s) => this.isMarkedSeen(s)) : EMPTY_READY;
    const changesMemberOf = (s) => {
      const place = activeProjectMember(chosen?.group, s);
      if (!place || !hasRepositories(place) || isDisconnected(state, place.environmentId) || place.machine === undefined)
        return null;
      return place;
    };
    const activeIssueRef = keptIssue ?? openIssue;
    const activeIssue = showingIssues && bundle && activeIssueRef ? bundle.issues.find((each) => each.issueId === activeIssueRef.issueId) ?? null : null;
    const demand = !checking6() && chosen ? pullsDemand({
      overviewShown,
      showingIssues,
      projectKey: nextKey,
      ready,
      activeIssue,
      bundleLoadedAt: bundle?.loadedAt ?? 0
    }) : null;
    const repos = (overviewShown || demand !== null) && member ? githubRepositories(member.project.project.repositories) : [];
    const pullMachine = repos.length > 0 && member && !isDisconnected(state, member.environmentId) ? member.machine : undefined;
    const ghPlace = demand !== null && member && pullMachine !== undefined && repos.length > 0 ? {
      on: pullMachine,
      cwd: member.project.project.directory,
      owners: sessions.filter((s) => s.session.environmentId === member.environmentId).map((s) => ({
        sessionId: s.session.sessionId,
        directory: s.session.directory,
        title: s.session.title
      })),
      repositories: repos
    } : null;
    if (!checking6()) {
      if (overviewShown && chosen) {
        const shownReady = ready.agents.flatMap((agent) => this.unfoldedReady.has(sessionKey(agent.session.session)) ? [agent.session, ...agent.children.map((child) => child.session)] : [agent.session]);
        this.reviewWork.sync(shownReady, (s) => changesMemberOf(s)?.machine, this.cx);
      }
      this.reviewPulls.follow(nextKey, demand, ghPlace, this.cx);
    }
    const onDocFocus = (focused) => {
      setPanelFocus("agents", focused || this.handle.is_focused() || this.library.focused);
    };
    const openArtifact = (rel) => {
      const folder = bundle?.info;
      if (folder && chosen && member && member.machine !== undefined)
        showPanelFile({ ...artifactFile(folder, rel, member.machine, fullName(chosen.group)), shownAt: Date.now() }, false);
    };
    this.library.follow(keptIssue === null && tab === "library" ? bundle?.info?.directory : undefined, member?.machine, flipped, openLibraryDoc, nextKey, this.cx, onDocFocus);
    const theme = themeColors();
    const projectTile = chosen ? this.tiles.tile(chosen.group, null, theme.raised, undefined, CHROME_ICON) : null;
    const ui = {
      tab: this.tab,
      agents,
      earlier,
      earlierShown: this.earlierShown,
      toggleEarlier: (cx) => {
        this.earlierShown = this.earlierShown > 0 ? 0 : EARLIER_PAGE;
        cx.notify();
      },
      moreEarlier: (cx) => {
        this.earlierShown += EARLIER_PAGE;
        cx.notify();
      },
      openEarlier: (session) => this.openEarlier(session),
      now: this.now,
      flipped,
      library: this.library,
      work: this.work,
      attention: viewState.attention.get().filter((item) => item.projectId === projectId && item.environmentId === member?.environmentId),
      groups,
      projectTile,
      overviewAttention: this.overviewAttention,
      overviewScroll: this.overviewScroll,
      overviewVisible: overviewShown,
      ready: {
        ready,
        knownPulls: this.reviewPulls.rows(nextKey),
        pullMachine,
        now: this.now,
        hovered: this.hoveredReady,
        unfolded: this.unfoldedReady,
        workOf: (s) => this.reviewWork.said(s, changesMemberOf(s)?.machine),
        hasChanges: (s) => changesMemberOf(s) !== null,
        openChanges: (s) => {
          const place = changesMemberOf(s);
          if (chosen && place) {
            showPanelChanges({
              projectKey: chosen.group.key,
              environmentId: place.environmentId,
              projectId: place.project.project.projectId,
              directory: s.session.directory
            });
          }
        },
        hover: (key, cx) => {
          if (key === this.hoveredReady)
            return;
          this.hoveredReady = key;
          cx.notify();
        },
        toggleHelpers: (key, cx) => {
          if (!this.unfoldedReady.delete(key))
            this.unfoldedReady.add(key);
          cx.notify();
        },
        dismiss: (list, cx) => this.dismissReady(list, cx),
        openIssue: (issue) => {
          if (member)
            openPanelIssue(member.environmentId, issue);
        },
        openArtifact
      },
      issueFilter,
      issues: this.issues,
      openIssue,
      keptIssue,
      issuesListShown: listShown(panel, "issues"),
      openLibraryDoc,
      libraryListShown: listShown(panel, "library"),
      onDocFocus,
      openListIssue: (issue, keep) => {
        if (member)
          this.openListItem("issues", issueFile(member.environmentId, issue), keep);
      },
      openListDoc: (file, keep) => this.openListItem("library", file, keep),
      onMouseDown: (e, cx) => this.onMouseDown(e, cx),
      toggleIssuesView: (cx) => {
        updatePanel({ issuesView: panel.issuesView === "board" ? "list" : "board" });
        cx.notify();
      },
      handle: this.handle,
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
        if (!narrowed)
          updatePanel({ flipped: [...flipped] });
        cx.notify();
      },
      openArtifact
    };
    return inspectorView(theme, chosen, member, bundle, state, this.now, ui);
  }
  pruneMarkedSeen(sessions) {
    if (this.markedSeen.size === 0)
      return;
    const byKey = new Map(sessions.map((s) => [sessionKey(s.session), s]));
    for (const [key, stamp] of this.markedSeen) {
      const live = byKey.get(key);
      if (!live || sessionNeeds(live) !== "look" || seenStamp(live) !== stamp)
        this.markedSeen.delete(key);
    }
  }
  isMarkedSeen(session) {
    return this.markedSeen.get(sessionKey(session.session)) === seenStamp(session);
  }
  dismissReady(sessions, cx) {
    for (const s of sessions) {
      if (sessionNeeds(s) !== "look")
        continue;
      const key = sessionKey(s.session);
      const stamp = seenStamp(s);
      if (this.markedSeen.get(key) === stamp)
        continue;
      this.markedSeen.set(key, stamp);
      if (s.session.needs !== "look")
        continue;
      this.cx.spawn(async (task) => {
        try {
          await markSeen(s.session);
        } catch {
          if (this.markedSeen.get(key) === stamp)
            this.markedSeen.delete(key);
          notify5({ title: "Couldn't mark as seen", level: "error" });
          task.notify();
        }
      });
    }
    cx.notify();
  }
}
export {
  Agents as default
};
