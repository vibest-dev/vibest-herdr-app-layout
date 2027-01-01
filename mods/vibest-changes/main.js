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
var cap = (items, max) => ({
  shown: items.slice(0, max),
  more: Math.max(0, items.length - max)
});

// packages/state/src/github-pull.ts
var githubPull = (url) => {
  const match = /^https?:\/\/github\.com\/([^/]+\/[^/]+)\/pull\/(\d+)(?:[/?#]|$)/i.exec(url);
  return match ? { repository: match[1].toLowerCase(), number: match[2] } : null;
};
var GITHUB = "github.com/";
var githubRepositories = (repositories) => repositories.flatMap(({ path, identity }) => identity?.startsWith(GITHUB) ? [{ path, name: identity.slice(GITHUB.length) }] : []);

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
var runningInHc = (s) => s.session.terminal?.runtime === "hc";
var sharesName = (environments, { environmentId, name }) => environments.some((each) => each.environmentId !== environmentId && each.name === name);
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

// packages/state/src/start.ts
var pullTask = (number, title, branch) => ({
  name: `#${number} ${title}`,
  words: `Work on pull request #${number}: ${title}
Start from its branch, ${branch}, in a worktree of its own.
`
});
var branchTask = (branch) => ({
  name: branch,
  words: `Work on the branch ${branch}, in a worktree of its own.
`
});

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
var holding = (folders, folder) => folders.filter((each) => `${trimmed(folder)}/`.startsWith(`${trimmed(each)}/`)).sort((a, b) => b.length - a.length)[0];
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
var repositoriesOf = (paths) => paths.map((path) => ({ path, label: paths.length > 1 ? trimmed(path).split("/").at(-1) ?? path : null }));
var placeForMember = (group, member, wanted, session) => {
  if (member.machine === undefined)
    return null;
  const { directory: root, repositories } = member.project.project;
  const target = wanted ?? session?.session.directory ?? root;
  const owners = group.sessions.filter((s) => s.session.environmentId === member.environmentId && s.session.projectId === member.project.project.projectId).map((s) => ({ sessionId: s.session.sessionId, directory: s.session.directory, title: s.session.title }));
  const project = JSON.stringify([member.environmentId, root, member.machine]);
  return {
    session: session?.session,
    projectId: member.project.project.projectId,
    environmentId: member.environmentId,
    project,
    key: JSON.stringify([project, target]),
    root,
    repositories: repositoriesOf(repositories.map((r) => r.path)),
    github: githubRepositories(repositories),
    on: member.machine,
    wanted: target,
    owners
  };
};
var placeIn = (chosen, focus, page) => {
  const session = focus?.group.key === chosen.group.key ? focus.session : chosen.top;
  const member = page ? chosen.group.members.find((m) => m.environmentId === page.environmentId && m.project.project.projectId === page.projectId) : chosen.member ?? activeProjectMember(chosen.group, session);
  if (!member)
    return null;
  return placeForMember(chosen.group, member, undefined, session ?? undefined);
};

// packages/state/src/changes.ts
var branchOptions = (worktrees, owners, repository) => worktrees.map((w) => {
  const branch = w.branch ?? `detached ${w.head.slice(0, 7)}`;
  const folder = trimmed(w.path).split("/");
  const leaf = folder.at(-1);
  const detachedTitle = leaf === repository ? folder.slice(-2).join("/") : leaf;
  return {
    key: w.path,
    path: w.path,
    ref: null,
    name: repository === null ? branch : `${repository} · ${branch}`,
    title: soleTitle(owners, w.path) ?? (w.branch === null ? detachedTitle || w.path : null)
  };
});
var repositoryOptions = (list, owners) => {
  const checkedOut = new Set(list.worktrees.map((w) => w.branch));
  return [
    ...branchOptions(list.worktrees, owners, list.label),
    ...list.branches.filter((branch) => !checkedOut.has(branch)).map((branch) => ({
      key: `${list.path}#${branch}`,
      path: list.path,
      ref: branch,
      name: list.label === null ? branch : `${list.label} · ${branch}`,
      title: null
    }))
  ];
};
var shownBranch = (options, wanted, picked) => options.find((o) => o.key === picked) ?? options.find((o) => wanted !== null && ownsWorktree(wanted, o.path)) ?? options[0] ?? null;
var nextTarget = (previous, place, picks) => {
  if (place === null)
    return null;
  const picked = picks.get(place.project) ?? null;
  const key = picked === null ? place.key : JSON.stringify(["picked", place.project, picked]);
  if (previous?.key !== key)
    return { key, place, picked };
  previous.place = place;
  return previous;
};
var fileGroups = (staged, unstaged, commits) => [
  { kind: "staged", title: "Staged", files: staged },
  { kind: "unstaged", title: "Unstaged", files: unstaged },
  ...commits === null ? [] : [
    {
      kind: "commits",
      title: `${commits.count} commit${commits.count === 1 ? "" : "s"} ahead of ${commits.base}`,
      files: commits.files
    }
  ]
].filter((group) => group.files.length > 0);
var filesToCommit = (groups) => {
  const count = (kind) => groups.find((group) => group.kind === kind)?.files.length ?? 0;
  const staged = count("staged");
  const total = staged || count("unstaged");
  return total === 0 ? null : { count: total, staged: staged > 0 };
};
var keptSelection = (groups, previous) => {
  const holds = (group) => group.files.some((f) => f.path === previous?.path);
  const home = groups.find((g) => g.kind === previous?.group && holds(g)) ?? groups.find(holds);
  const first = groups[0];
  if (previous !== null && home !== undefined)
    return { group: home.kind, path: previous.path };
  return first === undefined ? null : { group: first.kind, path: first.files[0].path };
};
var countLines = (text) => text ? text.split(`
`).length - Number(text.endsWith(`
`)) : 0;
var untab = (text) => text.replace(/[^\t]*\t/g, (s) => s.slice(0, -1).padEnd(s.length - 1 - (s.length - 1) % 4 + 4));
var diffRows = (lines) => {
  let old = 0;
  let next = 0;
  return lines.map((line) => {
    const hunk = /^@@ -(\d+)(?:,\d+)? \+(\d+)/.exec(line);
    if (hunk) {
      old = Number(hunk[1]);
      next = Number(hunk[2]);
      return { kind: "@", text: line };
    }
    const text = untab(line.slice(1)) || " ";
    if (line.startsWith("-"))
      return { kind: "-", before: old++, text };
    if (line.startsWith("+"))
      return { kind: "+", after: next++, text };
    if (line.startsWith(" "))
      return { kind: " ", before: old++, after: next++, text };
    return { kind: "", text: line };
  });
};
var LEAST_DIGITS = 3;
var diffOf = (rows) => ({
  rows,
  digits: String(rows.reduce((most, row) => Math.max(most, row.before ?? 0, row.after ?? 0), 10 ** (LEAST_DIGITS - 1))).length
});
var MAX_LINES = 1500;
var MAX_LINE = 4000;
var hunkLines = (diff, binary) => {
  const all = diff.replace(/\n$/, "").split(`
`);
  const first = all.findIndex((line) => line.startsWith("@@"));
  return first < 0 ? [binary ? "Binary file changed" : "No text diff available"] : all.slice(first);
};
var newFileLines = (text) => {
  if (text === null)
    return ["Cannot preview this file (binary, too large, or unreadable)"];
  if (text.includes("\x00"))
    return ["Binary file · no text diff"];
  const body = text.replace(/\n$/, "").split(`
`);
  return [`@@ -0,0 +1,${countLines(text)} @@`, ...body.map((line) => `+${line}`)];
};
var shownLines = (lines) => {
  const { shown, more } = cap(lines, MAX_LINES);
  return [...shown.map((line) => cut(line, MAX_LINE)), ...more > 0 ? [`… ${more} more lines`] : []];
};

// packages/state/src/comments-text-lines.ts
var AROUND = 2;
var MAX_AROUND = 32;
var sameLines = (lines, at, then, from, step) => {
  let count = 0;
  while (then[from + step * count] !== undefined && lines[at + step * count] === then[from + step * count])
    count++;
  return count;
};
var contextMatches = (lines, marked, above, below, valid) => {
  if (marked.length === 0 || marked.length > lines.length)
    return [];
  const found = [];
  for (let at = 0;at <= lines.length - marked.length; at++) {
    if (!valid(at))
      continue;
    let matches = true;
    for (let i = 0;i < marked.length; i++) {
      if (lines[at + i] !== marked[i]) {
        matches = false;
        break;
      }
    }
    if (!matches)
      continue;
    const end = at + marked.length;
    const near = sameLines(lines, at - 1, above, above.length - 1, -1) + sameLines(lines, end, below, 0, 1);
    found.push({ near, at });
  }
  return found;
};
var captureLineContext = (lines, from, to, valid = () => true) => {
  const marked = lines.slice(from, to);
  const limit = Math.min(lines.length, MAX_AROUND);
  let around = Math.min(AROUND, limit);
  for (;; ) {
    const above = lines.slice(Math.max(0, from - around), from);
    const below = lines.slice(to, Math.min(lines.length, to + around));
    const scores = contextMatches(lines, marked, above, below, valid).map(({ near }) => near).sort((a, b) => b - a);
    const others = scores[1] ?? 0;
    if (around >= limit || (scores[1] ?? -1) < (scores[0] ?? 0)) {
      return { above, below, others };
    }
    around = Math.min(around * 2, limit);
  }
};
var uniqueLineMatch = (lines, marked, above, below, others, fallback, valid = () => true) => {
  const alone = above.length === 0 && below.length === 0;
  const maxContext = above.length + below.length;
  const saturated = !alone && others === maxContext && (above.length >= MAX_AROUND || below.length >= MAX_AROUND);
  const matches = contextMatches(lines, marked, above, below, valid);
  if (saturated) {
    if (fallback === null)
      return null;
    const kept = matches.find(({ near, at }) => near === maxContext && at === fallback);
    return kept === undefined ? null : kept.at;
  }
  const found = matches.filter(({ near }) => alone || near > others);
  if (found.length === 0)
    return null;
  const most = Math.max(...found.map(({ near }) => near));
  const best = found.filter(({ near }) => near === most);
  return best.length === 1 ? best[0].at : null;
};
var formatTextLineRange = ({ start, end }) => start === end ? `line ${start}` : `lines ${start}-${end}`;

// packages/state/src/comments-diff.ts
var CHANGED = "these lines have changed since";
var lineOn = (row, side) => {
  const number = side === "old" ? row?.before : row?.after;
  return number === undefined ? null : { side, number };
};
var sideOf = (lines, side) => diffRows(lines).flatMap((each, row) => {
  const line = lineOn(each, side);
  return line === null ? [] : [{ line, row, text: lines[row].slice(1) }];
});
var lineAnchorOn = (group, path, lines, index) => {
  const row = diffRows(lines)[index];
  const line = lineOn(row, "new") ?? lineOn(row, "old");
  if (line === null)
    return null;
  const all = sideOf(lines, line.side);
  const at = all.findIndex((each) => each.row === index);
  if (at < 0)
    return null;
  const { above, below, others } = captureLineContext(all.map(({ text }) => text), at, at + 1);
  return {
    kind: "line",
    group,
    path,
    line,
    marked: lines[index],
    above,
    below,
    others
  };
};
var uniqueLineIn = (anchor, lines, group = anchor.group) => {
  const all = sideOf(lines, anchor.line.side);
  const fallbackIndex = all.findIndex((each) => each.line.number === anchor.line.number);
  const at = uniqueLineMatch(all.map(({ text }) => text), [anchor.marked.slice(1)], anchor.above, anchor.below, anchor.others, fallbackIndex >= 0 ? fallbackIndex : null);
  return at === null ? null : { kind: "line", group, line: all[at].line, row: all[at].row };
};
var linePlaceInDiffs = (anchor, diffs) => {
  const isHome = ({ group }) => group === anchor.group;
  for (const { group, lines } of [...diffs.filter(isHome), ...diffs.filter((diff) => !isHome(diff))]) {
    const place = uniqueLineIn(anchor, lines, group);
    if (place !== null)
      return place;
  }
  return null;
};
var lineLabel = (line) => {
  if (line === null)
    return CHANGED;
  return `${line.side === "old" ? "old " : ""}line ${line.number}`;
};
var selectionAnchor = (file, lines, index) => lineAnchorOn(file.group, file.path, lines, index);

// packages/state/src/comments-passage.ts
var CHANGED_PASSAGE = "this passage has changed since";
var oneLineQuote = (quote) => quote.trim().split(/\s+/).filter(Boolean).join(" ");
var shortQuote = (quote) => {
  const flat = oneLineQuote(quote);
  const chars = [...flat];
  if (chars.length <= 42)
    return flat;
  return `${chars.slice(0, 40).join("").trimEnd()}…`;
};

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

// packages/state/src/file-meta.ts
var libraryRoots = [
  ProjectFolder.notes,
  ProjectFolder.preferences,
  ProjectFolder.artifacts,
  ProjectFolder.memory
];
var IMAGE_EXTS = new Set(["png", "jpg", "jpeg", "gif", "webp", "svg"]);
var MARK_PRIORITY = new Map([
  ["U", 4],
  ["D", 3],
  ["M", 2],
  ["A", 1]
]);
var MUTED_ENTRIES = new Set(["node_modules", "dist", "build", "target", ".turbo", ".next", ".cache", ".DS_Store"]);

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

// packages/state/src/comments.ts
var NO_REVIEW = { comments: [], writing: null, seen: [], agent: null };
var commentPath = (comment) => comment.anchor.kind === "line" ? comment.anchor.path : comment.anchor.file;
var isUnsent = (comment) => comment.sent !== comment.text;
var unsentComments = (review) => review.comments.filter(isUnsent);
var commentOn = (file, lines, index) => {
  const anchor = selectionAnchor(file, lines, index);
  return anchor === null ? null : { id: 0, anchor, text: "", sent: null };
};
var commentPlace = (comment, diffs) => comment.anchor.kind === "line" ? linePlaceInDiffs(comment.anchor, diffs) : null;
var commentLocationLabel = (comment, place, withFile) => {
  if (comment.anchor.kind === "line") {
    const at = place?.kind === "line" ? lineLabel(place.line) : CHANGED;
    return withFile ? `${comment.anchor.path}, ${at}` : at;
  }
  if (comment.anchor.kind === "text-lines") {
    const at = place?.kind === "text-lines" ? formatTextLineRange(place) : CHANGED_PASSAGE;
    return withFile ? `${comment.anchor.file}, ${at}` : at;
  }
  const { file, quote } = comment.anchor;
  if (place?.kind === "passage")
    return withFile ? `${file}, “${shortQuote(quote)}”` : `“${oneLineQuote(quote)}”`;
  return withFile ? `${file}, ${CHANGED_PASSAGE}` : CHANGED_PASSAGE;
};
var commentCopyText = (comment) => {
  if (comment.anchor.kind === "line")
    return comment.anchor.marked.slice(1);
  if (comment.anchor.kind === "text-lines")
    return comment.anchor.marked;
  return comment.anchor.quote;
};
var reviewed = (lists, key) => {
  for (const { path, label, worktrees, branches } of lists) {
    const tree = worktrees.find((each) => each.path === key);
    if (tree !== undefined) {
      const name = tree.branch ?? `commit ${tree.head.slice(0, 7)}`;
      return {
        id: tree.branch === null ? key : `${path}#${tree.branch}`,
        name: label === null ? name : `${label} · ${name}`
      };
    }
    const branch = branches.find((each) => `${path}#${each}` === key);
    if (branch !== undefined) {
      return {
        id: key,
        name: label === null ? branch : `${label} · ${branch}`
      };
    }
  }
  return { id: key, name: key };
};
var reviewKey = (environmentId, lists, key) => JSON.stringify([environmentId, reviewed(lists, key).id]);
var commentCount = (count) => `${count} comment${count === 1 ? "" : "s"}`;
var reviewSummaryLabel = (comments) => {
  const unsent = comments.filter(isUnsent).length;
  return unsent === 0 ? `${commentCount(comments.length)} sent` : commentCount(unsent);
};
var subjectHeader = (subject) => {
  if (subject.kind === "branch") {
    return `Please go through these comments on the changes of ${subject.branch} in ${subject.folder}.
`;
  }
  if (subject.kind === "pull") {
    return `Please go through these comments on pull request #${subject.number} (${subject.title}) on ${subject.head}.
`;
  }
  return `Please go through these comments on ${subject.path}.
`;
};
var quoteLines = (lines) => lines.map((line) => line === "" ? ">" : `> ${line}`).join(`
`);
var commentsMessage = (subject, comments) => [
  subjectHeader(subject),
  ...comments.map(({ comment, place }) => {
    if (comment.anchor.kind === "line") {
      const { path, marked } = comment.anchor;
      let fence = "```";
      while (marked.includes(fence))
        fence += "`";
      const lines = place?.kind === "line" ? lineLabel(place.line) : CHANGED;
      return `
${path}, ${lines}:
${fence}diff
${marked}
${fence}
${comment.text}
`;
    }
    if (comment.anchor.kind === "text-lines") {
      const { file, marked } = comment.anchor;
      const quoted = quoteLines(marked.split(`
`));
      const head = place?.kind === "text-lines" ? `${file}, ${formatTextLineRange(place)}:` : `${file}, ${CHANGED_PASSAGE}:`;
      return `
${head}
${quoted}
${comment.text}
`;
    }
    const { file, quote } = comment.anchor;
    const quoted = quoteLines(quote.split(`
`));
    const head = place?.kind === "passage" ? `${file}:` : `${file}, ${CHANGED_PASSAGE}:`;
    return `
${head}
${quoted}
${comment.text}
`;
  })
].join("");
var sortPosition = (comment) => {
  if (comment.anchor.kind === "line")
    return comment.anchor.line.number;
  if (comment.anchor.kind === "text-lines")
    return comment.anchor.start;
  return comment.anchor.offset;
};
var inOrder = (a, b) => {
  const pathA = commentPath(a);
  const pathB = commentPath(b);
  if (pathA !== pathB)
    return pathA < pathB ? -1 : 1;
  return sortPosition(a) - sortPosition(b);
};
var keepWriting = (review) => {
  const { comments, writing } = review;
  if (writing === null)
    return review;
  const text = writing.text.trim();
  if (text === "")
    return { ...review, writing: null };
  if (writing.id > 0) {
    const updated = comments.map((each) => each.id === writing.id ? { ...each, text } : each);
    return { ...review, comments: updated, writing: null };
  }
  const nextId = comments.reduce((max, each) => Math.max(max, each.id), 0) + 1;
  return {
    ...review,
    comments: [...comments, { ...writing, id: nextId, text }].sort(inOrder),
    writing: null
  };
};
var startWriting = (review, comment) => {
  const kept = keepWriting(review);
  return { ...kept, writing: comment };
};
var editComment = (review, id) => {
  const kept = keepWriting(review);
  const found = kept.comments.find((each) => each.id === id);
  return found === undefined ? kept : { ...kept, writing: found };
};
var writeText = (review, text) => review.writing === null ? review : { ...review, writing: { ...review.writing, text } };
var cancelWriting = (review) => ({ ...review, writing: null });
var removeComment = (review, id) => ({
  ...review,
  comments: review.comments.filter((each) => each.id !== id),
  writing: review.writing?.id === id ? null : review.writing
});
var markSent = (review, went) => ({
  ...review,
  comments: review.comments.map((comment) => {
    const matched = went.find((each) => each.id === comment.id);
    return matched === undefined ? comment : { ...comment, sent: matched.text };
  })
});
var chooseReviewAgent = (review, agentKey) => ({
  ...review,
  agent: agentKey
});
var newFileVersion = (hash) => `${"0".repeat(hash.length)}..${hash}`;
var diffVersion = (diff) => {
  const [above = ""] = diff.split(/^@@/m, 1);
  return /^index ([\da-f]+\.\.[\da-f]+)/m.exec(above)?.[1] ?? above;
};
var diffVersions = (diff, group, paths) => diff.split(/^(?=diff --git )/m).flatMap((part) => {
  const path = paths.find((each) => part.startsWith(`diff --git a/${each} b/${each}
`));
  return path === undefined ? [] : [{ file: { group, path }, version: diffVersion(part) }];
});
var isSameFile = (a, b) => a.group === b.group && a.path === b.path;
var isSeen = ({ seen }, file) => seen.some((mark) => isSameFile(mark.file, file));
var toggleSeen = (review, file, version) => ({
  ...review,
  seen: isSeen(review, file) ? review.seen.filter((mark) => !isSameFile(mark.file, file)) : [...review.seen, { file, version }]
});
var followSeen = (review, judged, now) => ({
  ...review,
  seen: review.seen.flatMap((mark) => {
    if (!judged.includes(mark))
      return [mark];
    const same = now.filter(({ file, version }) => file.path === mark.file.path && version === mark.version);
    const kept = same.find(({ file }) => file.group === mark.file.group) ?? same[0];
    return kept === undefined ? [] : [kept];
  })
});
var chosenAgent = (sessions, chosen) => chosen === null ? null : sessions.find((session) => sessionKey(session.session) === chosen) ?? null;
var resolveReviewAgent = (sessions, chosenKey, fallback) => chosenKey !== null ? chosenAgent(sessions, chosenKey) : fallback;
var commentAgentName = (sessions, state, session) => {
  const titleOf = (each) => each.session.title || each.session.sessionId;
  const own = titleOf(session);
  const same = sessions.filter((other) => titleOf(other) === own).length;
  const machine = same > 1 ? environmentPlace(state, session.session.environmentId).label ?? "This computer" : null;
  return { name: own, machine };
};
var commentAgentOptions = (sessions, state, chosenKey, openKey, now) => sessions.map((session) => {
  const key = sessionKey(session.session);
  const { name, machine } = commentAgentName(sessions, state, session);
  const hint = machine === null ? null : (() => {
    const age = relativeTime(session.session.activeAt, now);
    const active = age === "now" ? "Active now" : `Active ${age} ago`;
    return `${machine} · ${active}${openKey === key ? " · Open" : ""}`;
  })();
  return {
    key,
    name,
    harness: session.session.harness,
    hint,
    chosen: chosenKey === key
  };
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
var checksOf = (pull) => pull.commits?.nodes[0]?.commit.statusCheckRollup?.state;
var progress = (pull) => {
  if (pull.state !== "OPEN")
    return [];
  const checks = checksOf(pull);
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
  const checks = checksOf(pull);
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
var baseName = (base) => base.replace(/^origin\//, "");
var COMMIT_PUSH_OPEN = "Commit, push and open a pull request";
var PUSH_OPEN = "Push and open a pull request";
var ON_A_NEW_BRANCH = new Map([
  [COMMIT_PUSH_OPEN, "Commit on a new branch, push it and open a pull request"],
  [PUSH_OPEN, "Put the commits on a new branch, push it and open a pull request"]
]);
var isOpen = (state) => state === "open" || state === "draft";
var changesLabel = (changed, open) => {
  const opens = changed.canOpen && open === null;
  if (changed.hasChanges)
    return opens ? COMMIT_PUSH_OPEN : "Commit and push";
  if (opens)
    return changed.hasCommits && changed.pull?.tip !== changed.tip ? PUSH_OPEN : null;
  return changed.unpushed ? "Push" : null;
};
var changesNext = (changed) => {
  const { machine, folder, branch, base, pull } = changed;
  const open = pull && isOpen(pull.state) ? pull : null;
  const label = changesLabel(changed, open);
  if (label === null)
    return open && { kind: "show", pull: open };
  const hasOwn = branch !== null && (base === null || baseName(base) !== branch);
  const last = trimmed(folder).split("/").at(-1) || folder;
  const what = (hasOwn ? undefined : ON_A_NEW_BRANCH.get(label)) ?? label;
  const words = changed.hasOthers ? `${what} in ${last}.` : `${what}.`;
  const place = branch === null ? folder : `${folder}, on the branch ${branch}`;
  return {
    kind: "ask",
    errand: {
      label,
      about: `${machine} ${folder}`,
      branch,
      words,
      task: `${words}
The changes are in ${place}.
`,
      name: branch ?? last
    }
  };
};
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
  return {
    next: pullNext(now, pull),
    follow: pullFollow(now, pull),
    isCrossRepository: now.pullRequest.isCrossRepository
  };
};
var ghRefused = (code, stderr, machine) => {
  const what = ghFailed(code, stderr, machine);
  const why = /^gh: ([^]*)$/.exec(stderr.trim())?.[1];
  return why !== undefined && what === NO_ANSWER ? why : what;
};
var workerOf = (sessions, environmentId, worktrees, folder) => {
  const isIn = ({ session }) => holding(worktrees, session.directory) === folder;
  const rank = (each) => Number(each.address === null) * 2 + Number(!isIn(each));
  return sessions.filter((each) => each.session.environmentId === environmentId && (isIn(each) || ownsWorktree(each.session.directory, folder))).sort((a, b) => rank(a) - rank(b))[0] ?? null;
};
var isBusy2 = (sessions, ref) => sessions.some((each) => sameSession(each.session, ref) && (each.status === "working" || each.status === "blocked"));
var stillUnderWay = (errands, sessions) => errands.flatMap((errand) => {
  const busy = isBusy2(sessions, errand.session);
  return errand.begun && !busy ? [] : [{ ...errand, begun: errand.begun || busy }];
});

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

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/index.ts
import { TextareaState } from "gpui-base";
import { View } from "gpui-kit";
import { checking as checking3, exec as exec2, notify as notify3, panes as panes4, readTextFile as readTextFile2, watchFolder } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/changes-target.ts
var applyChangesSignal = (requested, projectKey, signal) => {
  if (signal === "clear") {
    if (projectKey !== null)
      requested.delete(projectKey);
  } else if (signal !== null) {
    requested.set(signal.projectKey, signal);
  }
};
var resolveChangesPlace = (state, group, requested, fallback) => {
  const wanted = group ? requested.get(group.key) : undefined;
  if (wanted && group) {
    const member = group.members.find((m) => m.environmentId === wanted.environmentId && m.project.project.projectId === wanted.projectId);
    return member && hasRepositories(member) && !isDisconnected(state, member.environmentId) ? placeForMember(group, member, wanted.directory) : null;
  }
  return fallback();
};

// apps/vibest-herdr-app-layout/src/shared/comments-ui.ts
import { h_flex as h_flex4, Textarea, v_flex as v_flex3 } from "gpui-base";
import { div as div5, svg as svg4 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex3, v_flex } from "gpui-base";
import { div as div3, svg as svg3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
import { div } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);
var oneLine = (text) => div().min_w(0).truncate().child(text);
var readableLine = (id, text, name = text) => button(id, name).role("label").tab_stop(false).min_w(0).child(oneLine(text));

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { h_flex as h_flex2 } from "gpui-base";
import { svg as svg2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/chosen-color.ts
var DESTRUCTIVE_LIGHT = "#c10007";
var DESTRUCTIVE_DARK = "#ff6467";
var PRESSED_LIGHT = "#00000010";
var PRESSED_DARK = "#ffffff0d";
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var chosenColor = (background, selected, light) => {
  if (selected.toLowerCase() !== background.toLowerCase())
    return selected;
  return light ? "#0000000f" : "#ffffff14";
};
var destructiveColor = (t) => isLight(t) ? DESTRUCTIVE_LIGHT : DESTRUCTIVE_DARK;
var pressedColor = (t) => isLight(t) ? PRESSED_LIGHT : PRESSED_DARK;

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
var MENU_ITEM_RADIUS = 6;
var CARD_RADIUS = 10;
var CLEAR = "#00000000";
var PANEL_INSET = 8;
var CONTROL_INSET_X = 8;
var BUTTON_SM_PAD_X = 10;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var BUTTON_SM_HEIGHT = 28;
var BUTTON_ICON_XS = 24;
var BUTTON_ICON_SM = 28;
var MENU_ROW_H = 28;
var MENU_PAD = 4;
var DIALOG_FOOTER_RADIUS = RADIUS - 1;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div as div2, image, svg } from "gpui-kit";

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
var HARNESSES = [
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
var markPath = (id) => `mods/vibest-sidebar/${THINGS[id].mark}`;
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
var GLYPH_RATIO = 0.6;
var TILE_SM = 18;
var tileRadius = (size) => Math.round(size * RADIUS_RATIO);
var tile = (size, fill, content) => {
  const radius = tileRadius(size);
  return h_flex().relative().size(size).flex_none().items_center().justify_center().rounded(radius).bg(fill).border(1).border_color("#0000001f").shadow_xs().child(content).child(div2().absolute().top(0).left(0).right(0).h(size / 2).rounded_t(radius - 1).bg("#ffffff2e"));
};
var renderThing = (thing, path, size) => {
  if (thing.full) {
    const inner = Math.max(1, size - 2);
    const radius = Math.max(0, tileRadius(size) - 1);
    return tile(size, thing.tile, div2().size(inner).rounded(radius).overflow_hidden().child(svg(path).size(inner).text_color(thing.ink)));
  }
  const glyph = Math.round(size * GLYPH_RATIO);
  return tile(size, thing.tile, svg(path).size(glyph).text_color(thing.ink));
};
var thingTile = (id, size, picture) => {
  if (picture === undefined)
    return renderThing(THINGS[id], markPath(id), size);
  const glyph = Math.round(size * GLYPH_RATIO);
  if (!picture.endsWith(".svg"))
    return tile(size, "#ffffff", image(picture).size(glyph));
  return tile(size, THINGS[id].tile, svg(picture).size(glyph).text_color(THINGS[id].ink));
};

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var CHROME_ICON = 16;
var INLINE_ICON = 14;
var icon = (name) => `mods/vibest-sidebar/${name}.svg`;
var makeIconButton = (t, id, name, label, action, size, radius, glyph, on) => button(id, label).size(size).flex_none().flex().items_center().justify_center().rounded(radius).when(on, (el) => el.bg(pressedColor(t))).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(glyph));
var iconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_SM, CARD_RADIUS, CHROME_ICON, on);
var inlineIconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_XS, RADIUS, INLINE_ICON, on);

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_SIZE = 14;
var HERDR_TERMINAL_FONT = "JetBrains Mono";
var terminalFont = () => String(settings().font ?? "");
var monoFont = () => terminalFont() || HERDR_TERMINAL_FONT;
var terminalFontSize = () => Number(settings().font_size ?? HERDR_TERMINAL_SIZE);
var BODY = 14;
var META = 12;
var BODY_LINE = "20px";
var META_LINE = "16px";

// apps/vibest-herdr-app-layout/src/shared/card.ts
var iconPlace = (sign) => h_flex3().w(CHROME_ICON).flex_none().items_center().justify_center().child(sign);
var chevron = (shown) => svg3(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).items_center().justify_center().rounded(CARD_RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(BODY).line_height(BODY_LINE).font_medium().text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.hover))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/harness-visual.ts
var HARNESS_INDEX = new Map;
for (const id of HARNESSES) {
  const entry = THINGS[id];
  HARNESS_INDEX.set(id.toLowerCase(), id);
  for (const command of entry.commands ?? [])
    HARNESS_INDEX.set(command.toLowerCase(), id);
}
var indexedVisual = (id) => ({
  icon: id,
  label: THINGS[id].label
});
var harnessVisual = (harness, known) => {
  const key = harness.trim().toLowerCase();
  const indexed = HARNESS_INDEX.get(key);
  if (indexed !== undefined)
    return indexedVisual(indexed);
  const matched = known.find((p) => p.key.toLowerCase() === key || p.name.toLowerCase() === key);
  if (matched) {
    const matchedIndexed = HARNESS_INDEX.get(matched.key.toLowerCase());
    if (matchedIndexed !== undefined)
      return indexedVisual(matchedIndexed);
    if (matched.icon)
      return { icon: "agent", picture: matched.icon, label: matched.name || harness };
  }
  return { icon: "agent", label: harness };
};

// apps/vibest-herdr-app-layout/src/shared/menu.ts
import { Popover, v_flex as v_flex2 } from "gpui-base";
import { div as div4 } from "gpui-kit";
var POPOVER_MAX_H = 420;
var menuSurface = (t, el) => el.role("menu").bg(t.popover).p(MENU_PAD).text_size(BODY);
var menuBox = (t, el) => menuSurface(t, el).rounded(CARD_RADIUS).border(1).border_color(t.border).shadow_lg();
var menuItem = (el) => el.h(MENU_ROW_H).px(CONTROL_INSET_X).gap(INLINE_GAP).rounded(MENU_ITEM_RADIUS).items_center();
var menuRow = (t, id, name, active, enabled, subject) => menuItem(button(id, name, subject)).role("menu_item").disabled(!enabled).flex_none().text_color(enabled ? t.foreground : t.dim).when(active, (el) => el.bg(t.hover)).when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)));
var menuLabel = (text) => div4().flex_1().min_w(0).truncate().child(text);
var describedMenuRow = (t, row, label, description) => row.v_flex().items_stretch().h_auto().py(INLINE_GAP_TIGHT).gap(0).child(div4().child(label)).child(div4().whitespace_normal().text_size(META).line_height(META_LINE).text_color(t.muted).child(description));
var menuSeparator = (t, id) => div4().id(id).h(1).mx(CONTROL_INSET_X).my(4).flex_none().bg(t.border);
var menuPopover = (t, id, open, onOpenChange, trigger, width, items, anchor = "top_left") => Popover.new(id).anchor(anchor).open(open).on_open_change(onOpenChange).trigger(trigger).when(open, (el) => el.content(menuBox(t, v_flex2().id(`${id}-menu`).w(width).max_h(POPOVER_MAX_H).overflow_y_scroll()).children(items)));

// apps/vibest-herdr-app-layout/src/shared/comments-ui.ts
var LIST_MAX_H = 240;
var AGENT_MAX_W = 240;
var AGENT_MENU_W = 240;
var CHANGED_QUOTE_MAX_H = 100;
var textBox = (t, state, name) => div5().flex_1().min_w(0).px(12).py(INLINE_GAP_TIGHT).rounded(CARD_RADIUS).border_1().border_color(t.input).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(Textarea.new(state).accessibility_label(name).w_full().border_0().bg(CLEAR).text_size(BODY).text_color(t.foreground));
var changedQuote = (t, comment, place) => {
  if (place !== null)
    return null;
  const inner = comment.anchor.kind === "line" || comment.anchor.kind === "text-lines" ? v_flex3().w_full().children(comment.anchor.marked.split(`
`).map((line) => div5().w_full().truncate().font_family(monoFont()).text_size(META).text_color(t.muted).child(line === "" ? " " : line))) : div5().w_full().pl(INLINE_GAP).border_l(2).border_color(t.border).whitespace_normal().text_size(META).text_color(t.muted).child(comment.anchor.quote);
  return v_flex3().id(`changed-quote-${comment.id}`).w_full().max_h(CHANGED_QUOTE_MAX_H).overflow_y_scroll().child(inner);
};
var commentEditor = (t, ui, item) => {
  const about = commentLocationLabel(item.comment, item.place, true);
  const quote = changedQuote(t, item.comment, item.place);
  return v_flex3().id("comment-editor").w_full().p(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).bg(t.raised).on_key_down((e, cx) => {
    if (e.key === "escape") {
      cx.stop_propagation();
      ui.cancel(cx);
      return;
    }
    if ((e.keystroke === "cmd-c" || e.keystroke === "ctrl-c") && ui.words.value() === "") {
      cx.stop_propagation();
      ui.copy(cx);
    }
  }).child(readable("comment-about", about).text_size(META).text_color(t.muted)).when(quote !== null, (el) => el.child(quote)).child(h_flex4().w_full().child(textBox(t, ui.words, "Comment"))).child(h_flex4().w_full().justify_end().gap(INLINE_GAP).child(actionPill(t, "comment-copy", "Copy", ui.copied ? "✓ Copied" : "Copy", false, false, ui.copy)).child(actionPill(t, "comment-cancel", "Cancel", "Cancel", false, false, ui.cancel)).child(actionPill(t, "comment-keep", "Comment", "Comment", true, false, ui.keep)));
};
var inlineCommentCard = (t, { comment, place }) => {
  const location = commentLocationLabel(comment, place, false);
  const sent = !isUnsent(comment);
  const quote = changedQuote(t, comment, place);
  const head = h_flex4().w_full().gap(INLINE_GAP_TIGHT).items_center().child(oneLine(location).flex_1().text_size(META).text_color(t.muted)).when(sent, (el) => el.child(readable(`shown-sent-${comment.id}`, "Sent").text_size(META).text_color(t.muted)));
  const body = button(`shown-note-${comment.id}`, comment.text).role("label").tab_stop(false).w_full().min_w(0).text_size(BODY).text_color(t.foreground).child(div5().flex_1().min_w(0).whitespace_normal().child(comment.text));
  return v_flex3().w_full().p(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).bg(t.raised).child(head).when(quote !== null, (el) => el.child(quote)).child(body);
};
var listedCommentCard = (t, { comment, place }, ui) => {
  const location = commentLocationLabel(comment, place, true);
  const sent = !isUnsent(comment);
  const quote = changedQuote(t, comment, place);
  const head = h_flex4().w_full().gap(INLINE_GAP_TIGHT).items_center().child(oneLine(location).id(`listed-lines-${comment.id}`).flex_1().min_w(0).text_size(META).text_color(t.muted)).when(sent, (el) => el.child(readable(`listed-sent-${comment.id}`, "Sent").text_size(META).text_color(t.muted))).child(inlineIconButton(t, `listed-edit-${comment.id}`, "square-pen", "Edit", (cx) => ui.edit(comment.id, cx)).tooltip("Edit")).child(inlineIconButton(t, `listed-remove-${comment.id}`, "x", "Remove", (cx) => ui.remove(comment.id, cx)).tooltip("Remove"));
  const body = div5().w_full().whitespace_normal().text_size(BODY).text_color(t.foreground).child(comment.text);
  return button(`listed-comment-${comment.id}`, `${location}: ${comment.text}`).v_flex().items_stretch().cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => ui.open(comment, cx)).w_full().p(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).bg(t.raised).child(head).when(quote !== null, (el) => el.child(quote)).child(body);
};
var agentPicker = (t, ui) => {
  const parts = ui.agent ? [ui.agent.name, ui.agent.machine].filter(Boolean) : ["Choose an agent"];
  const shown = parts.join(" · ");
  const accessible = `Send to: ${parts.join(", ")}`;
  const hasOptions = ui.agentOptions.length > 0;
  const trigger = button("comments-agent", accessible).h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).gap(INLINE_GAP_TIGHT).items_center().rounded(CARD_RADIUS).max_w(AGENT_MAX_W).min_w(0).text_size(BODY).text_color(t.muted).when(hasOptions, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover).text_color(t.foreground)).on_click((_e, cx) => ui.setAgentsOpen(!ui.agentsOpen, cx))).child(div5().flex_initial().min_w(0).truncate().child(shown)).when(hasOptions, (el) => el.child(svg4(icon("chevron-down")).size(INLINE_ICON).flex_none().text_color(t.dim)));
  if (!hasOptions)
    return trigger;
  const items = ui.agentOptions.map((option) => {
    const row = menuRow(t, `agent-${option.key}`, option.name, option.chosen, true).on_click((_e, cx) => {
      ui.setAgentsOpen(false, cx);
      ui.chooseAgent(option.key, cx);
    }).child(iconPlace(thingTile(harnessVisual(option.harness, []).icon, TILE_SM)));
    const content = option.hint === null ? row.child(menuLabel(option.name)) : row.child(describedMenuRow(t, div5().flex_1().min_w(0), option.name, option.hint));
    return content.when(option.chosen, (el) => el.child(iconPlace(svg4(icon("check")).size(INLINE_ICON).flex_none().text_color(t.foreground))));
  });
  return menuPopover(t, "comments-agent-popover", ui.agentsOpen, (open, cx) => ui.setAgentsOpen(open, cx), h_flex4().min_w(0).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(trigger), AGENT_MENU_W, items, "bottom_right");
};
var list = (t, ui) => v_flex3().id("comments-list").w_full().max_h(LIST_MAX_H).gap(INLINE_GAP_TIGHT).overflow_y_scroll().children(ui.comments.map((item) => listedCommentCard(t, item, ui)));
var bar = (t, ui) => {
  const comments = ui.comments.map(({ comment }) => comment);
  const label = reviewSummaryLabel(comments);
  const unsent = comments.filter(isUnsent).length;
  const disabled = unsent === 0 || ui.writing !== null || ui.sending || ui.agent === null;
  return h_flex4().w_full().gap(INLINE_GAP).items_center().child(button("comments-count", label).flex_none().h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).gap(INLINE_GAP_TIGHT).items_center().rounded(CARD_RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => ui.unfold(cx)).child(chevron(ui.unfolded).text_color(t.muted)).child(div5().text_size(BODY).font_medium().child(label))).child(div5().flex_1().min_w(0)).child(agentPicker(t, ui)).child(actionPill(t, "comments-send", "Send", "Send", true, disabled, ui.send));
};
var diffLinesUi = (t, marks, press) => ({
  marked: marks.marked,
  notesFor: (index) => (marks.notes.get(index) ?? []).map((item) => inlineCommentCard(t, item)),
  press
});
var hasComments = (ui) => ui.showEditorInBar && ui.writing !== null || ui.comments.length > 0;
var commentsView = (t, ui) => v_flex3().id("comments-bar").w_full().gap(INLINE_GAP_TIGHT).when(ui.showEditorInBar && ui.writing !== null, (el) => el.child(commentEditor(t, ui, ui.writing))).when(ui.comments.length > 0 && ui.unfolded, (el) => el.child(list(t, ui))).when(ui.comments.length > 0, (el) => el.child(bar(t, ui)));

// apps/vibest-herdr-app-layout/src/shared/errands.ts
import { notify as notify2 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var HUB_PAGES = ["attention", "automation"];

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
var listOpen = (state, tab) => state.lists?.open?.[tab] ?? null;
var listBack = (state, tab) => {
  if (!state.lists?.open?.[tab])
    return state;
  const nextOpen = { ...state.lists.open };
  delete nextOpen[tab];
  return { ...state, lists: { open: nextOpen, hidden: state.lists.hidden ?? [] } };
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
      if (!state.files.some((file) => sameFile(file, item))) {
        const lists = { open: { ...state.lists?.open, [listTab]: item }, hidden: state.lists?.hidden ?? [] };
        return openItem({ ...state, lists }, listTab, true);
      }
    } else if (sameFile(listOpen(state, listTab), item)) {
      state = listBack(state, listTab);
    }
  }
  const { files, preview } = state;
  const existing = files.find((file) => sameFile(file, item));
  if (existing)
    return {
      ...state,
      active: item,
      files: item.project || item.issue || item.pull ? files.map((file) => file === existing ? item : file) : files,
      preview: keep && sameFile(item, preview) ? null : preview
    };
  return {
    ...state,
    active: item,
    files: preview && !keep ? files.map((file) => sameFile(file, preview) ? item : file) : [...files, item],
    preview: keep ? preview : item
  };
};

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
var HARNESSES2 = "vibest.environment.harnesses";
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
var sendMessage = async ({ sessionId, environmentId }, text) => {
  await call("session.send", { params: { sessionId }, payload: { text }, environmentId });
};
var worktreeOwners = async (projectId, environmentId) => {
  const page = await call("worktree.list", { projectId, environmentId });
  return page?.data.flatMap((project) => project.worktrees.flatMap((tree) => tree.sessions.map((s) => ({ sessionId: s.sessionId, directory: tree.path, title: s.title })))) ?? [];
};
var requestProjectsRefresh = (environmentId) => {
  setShared3(SIGNAL.refreshProjects, `${environmentId}
${Date.now()}`);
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
    const raw = String(shared3(HARNESSES2) ?? "");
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

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared7(FOCUS_KEY) ?? ""));
var setPanelFocus = (mod, focused) => {
  const current = readFocusMap();
  const { next, changed } = updatePanelFocus(current, mod, focused);
  if (!changed)
    return;
  setShared5(FOCUS_KEY, anyPanelFocused(next) ? JSON.stringify(next) : "");
};
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared5(FOCUS_KEY, "");
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared8, window as window2 } from "herdr";
var hasRepository = (key, member) => hasRepositories(member ?? panelProject().groups.flatMap((group) => group.members).find((each) => memberKeyOf(each) === key) ?? null);
var readPanel = (key = panelProject().key, member) => projectPanel(viewState.panels.get(), key, () => hasRepository(key, member));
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
var panelShows = (child) => Boolean(window2()?.visible) && panelOpen(child);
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
    setShared6(SIGNAL.panelShownAt, String(Date.now()));
  setPanel(openItem(readPanel(key), item, keep), key);
  if (panelMode(liveLayout()) === "chat")
    setPanelMode("panel");
};
var showPanelFile = (file, keep = false, key) => showItem(file, keep, key);
var takeChangesTarget = () => {
  const raw = shared8(SIGNAL.changesTarget);
  if (!raw)
    return null;
  setShared6(SIGNAL.changesTarget, null);
  if (raw === "clear")
    return "clear";
  try {
    const target = JSON.parse(String(raw));
    return target;
  } catch {
    return null;
  }
};
var showPanelPull = (url, on) => {
  const ref = githubPull(url);
  if (ref)
    showPanelFile({ path: url, on, pull: { number: Number(ref.number), state: "open" } });
};

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var RECENT_KEEP = 8;
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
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

// apps/vibest-herdr-app-layout/src/shared/errands.ts
var ASKED = "The agent is at it…";
var workerAt = (state, { place, worktrees, folder }) => {
  const sessions = panelProject(state).chosen?.group.sessions ?? [];
  const shown = sessions.filter((each) => place.session && sameSession(each.session, place.session));
  return folder === null ? null : workerOf([...shown, ...sessions], place.environmentId, worktrees, folder);
};

class Errands {
  underWay = [];
  isUnderWay(errand) {
    return this.underWay.some((each) => each.about === errand.about);
  }
  someEnded(state) {
    const before = this.underWay.length;
    this.underWay = stillUnderWay(this.underWay, state.sessions);
    return this.underWay.length < before;
  }
  ask(errand, state, where, cx) {
    const { chosen } = panelProject(state);
    if (chosen === null)
      return;
    const worker = workerAt(state, where);
    if (worker === null) {
      startWithTask(chosen.group, { name: errand.name, words: errand.task }, where.place.environmentId);
      return;
    }
    const { session } = worker;
    showSession(worker, chosen.group);
    this.underWay = [
      ...this.underWay.filter((each) => each.about !== errand.about),
      { about: errand.about, session, begun: isBusy2(state.sessions, session) }
    ];
    cx.spawn(async (task) => {
      try {
        await sendMessage(session, errand.words);
      } catch {
        this.underWay = this.underWay.filter((each) => !sameSession(each.session, session));
        notify2({ title: "Couldn't ask the agent", level: "error" });
        task.notify();
      }
    });
  }
}

// packages/state/src/branch.ts
var changeTotals = (files) => ({
  files: files.length,
  add: files.reduce((n, f) => n + f.add, 0),
  del: files.reduce((n, f) => n + f.del, 0)
});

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
    return {
      detail,
      worktrees,
      ...now === null ? { next: null, follow: null, isCrossRepository: false } : pullSteps(now, detail)
    };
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

// apps/vibest-herdr-app-layout/src/shared/page-turn.ts
var LATE_MS = 200;
var LATE_OPACITY = 0.5;
var untilTurned = (page, isLate) => page.when(isLate, (el) => el.opacity(LATE_OPACITY));

// apps/vibest-herdr-app-layout/src/shared/row-list.ts
import { Scrollbar, v_virtual_list, VirtualListScrollHandle } from "gpui-base";
import { div as div6 } from "gpui-kit";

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
    return div6().id(`${id}-rows`).role("list_box").accessibility_label(label).track_focus(this.handle).tab_index(0).on_key_down((e, cx) => this.onKeyDown(e, activate, cx)).on_mouse_down("left", (e) => {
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

// apps/vibest-herdr-app-layout/src/shared/worktree-place.ts
import { panes as panes3 } from "herdr";
var worktreePlace = (state) => {
  const { chosen, groups } = panelProject(state);
  if (chosen === null)
    return null;
  const page = pagePlace(() => groups);
  const focus = page ? null : focusedVibestSession(groups, state.sessions, panes3());
  return placeIn(chosen, focus, page);
};

// apps/vibest-herdr-app-layout/src/shared/review-controller.ts
var WORDS_ROWS = 8;

class ReviewController {
  words;
  store;
  unfolded = false;
  agentsOpen = false;
  sending = false;
  copied = false;
  copyOverride = null;
  activeKey = null;
  constructor(words, typing, store = new Map) {
    this.store = store;
    this.words = words;
    this.words.set_auto_grow(2, WORDS_ROWS);
    this.words.on("change", (_e, changed) => {
      if (this.activeKey !== null)
        this.store.set(this.activeKey, writeText(this.review, this.words.value()));
      changed.notify();
    });
    this.words.on("submit", (e, cx) => {
      if (e.shift)
        return;
      this.keep();
      cx.notify();
    });
    this.words.on("focus", () => typing(true));
    this.words.on("blur", () => typing(false));
  }
  release() {
    this.words.release();
  }
  get key() {
    return this.activeKey;
  }
  get review() {
    return this.activeKey !== null && this.store.get(this.activeKey) || NO_REVIEW;
  }
  put(review) {
    this.copied = false;
    if (this.activeKey === null)
      return;
    this.store.set(this.activeKey, review);
    if (review.writing !== null && this.words.value() !== review.writing.text)
      this.words.set_value(review.writing.text);
  }
  show(key) {
    if (key === this.activeKey)
      return;
    this.activeKey = key;
    this.unfolded = false;
    this.agentsOpen = false;
    this.copyOverride = null;
    this.put(this.review);
  }
  isSeen(file) {
    return isSeen(this.review, file);
  }
  toggleSeen(file, version) {
    if (this.activeKey !== null)
      this.store.set(this.activeKey, toggleSeen(this.review, file, version));
  }
  followSeen(judged, now) {
    if (this.activeKey !== null)
      this.store.set(this.activeKey, followSeen(this.review, judged, now));
  }
  write(comment, copyOverride = null) {
    this.copyOverride = copyOverride;
    this.put(startWriting(this.review, comment));
    this.words.focus();
  }
  edit(id) {
    this.copyOverride = null;
    if (this.review.writing?.id !== id)
      this.put(editComment(this.review, id));
    this.words.focus();
  }
  keep() {
    this.copyOverride = null;
    this.put(keepWriting(this.review));
    return this.review.comments;
  }
  cancel() {
    this.copyOverride = null;
    this.put(cancelWriting(this.review));
  }
  remove(id) {
    if (this.review.writing?.id === id)
      this.copyOverride = null;
    this.put(removeComment(this.review, id));
  }
  chooseAgent(agentKey) {
    this.put(chooseReviewAgent(this.review, agentKey));
  }
  sent(key, went) {
    this.store.set(key, markSent(this.store.get(key) ?? NO_REVIEW, went));
  }
  resolveAgent(sessions, fallback) {
    return resolveReviewAgent(sessions, this.review.agent, fallback);
  }
  lineMarks(rowOf) {
    const { comments, writing } = this.review;
    const notes = new Map;
    for (const comment of comments) {
      if (writing?.id === comment.id)
        continue;
      const hit = rowOf(comment);
      if (hit === null)
        continue;
      const list = notes.get(hit.row) ?? [];
      list.push({ comment, place: hit.place });
      notes.set(hit.row, list);
    }
    return { marked: writing === null ? null : rowOf(writing)?.row ?? null, notes };
  }
  pressLine(index, source) {
    const hadWriting = this.review.writing !== null;
    const kept = this.keep();
    const existing = kept.find((each) => source.rowOf(each)?.row === index);
    if (existing !== undefined) {
      this.edit(existing.id);
      return true;
    }
    const created = source.createAt(index);
    if (created === null)
      return hadWriting;
    this.write(created);
    return true;
  }
  ui(options) {
    const {
      state,
      sessions,
      fallbackAgent,
      openSessionKey,
      placeOf,
      showEditorInBar = true,
      onOpen,
      onEdit,
      onSend,
      now = Date.now()
    } = options;
    const { comments, writing } = this.review;
    const hasSaved = comments.length > 0;
    const agent = hasSaved ? this.resolveAgent(sessions, fallbackAgent) : null;
    const chosenKey = agent === null ? null : sessionKey(agent.session);
    return {
      comments: comments.map((comment) => ({ comment, place: placeOf(comment) })),
      writing: writing === null ? null : { comment: writing, place: placeOf(writing) },
      showEditorInBar,
      copied: this.copied,
      words: this.words,
      unfolded: this.unfolded,
      agentsOpen: this.agentsOpen,
      agent: agent === null ? null : commentAgentName(sessions, state, agent),
      agentOptions: hasSaved ? commentAgentOptions(sessions, state, chosenKey, openSessionKey, now) : [],
      sending: this.sending,
      unfold: (cx) => {
        this.unfolded = !this.unfolded;
        cx.notify();
      },
      setAgentsOpen: (open, cx) => {
        this.agentsOpen = open;
        cx.notify();
      },
      chooseAgent: (agentKey, cx) => {
        this.chooseAgent(agentKey);
        cx.notify();
      },
      open: (comment, cx) => onOpen(comment, cx),
      edit: (id, cx) => {
        if (onEdit)
          onEdit(id, cx);
        else {
          this.edit(id);
          cx.notify();
        }
      },
      remove: (id, cx) => {
        this.remove(id);
        cx.notify();
      },
      copy: (cx) => {
        const current = this.review.writing;
        if (current === null)
          return;
        const text = current.id === 0 && this.copyOverride !== null ? this.copyOverride : commentCopyText(current);
        cx.write_to_clipboard(text);
        this.copied = true;
        cx.notify();
      },
      keep: (cx) => {
        this.keep();
        cx.notify();
      },
      cancel: (cx) => {
        this.cancel();
        cx.notify();
      },
      send: (cx) => {
        if (agent !== null)
          onSend(agent, cx);
      }
    };
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/commenting.ts
var reviews = new Map;
var seenIn = (key) => (reviews.get(key) ?? NO_REVIEW).seen;

class Commenting extends ReviewController {
  shown = null;
  places = new Map;
  constructor(words, typing) {
    super(words, typing, reviews);
  }
  look(shown) {
    this.shown = shown;
    this.places.clear();
  }
  place(comment) {
    if (comment.anchor.kind !== "line")
      return { place: null, row: null };
    const cacheKey = `${comment.id}:${comment.anchor.group ?? ""}:${comment.anchor.path}:${comment.anchor.line.side}:${comment.anchor.line.number}`;
    const known = this.places.get(cacheKey);
    if (known !== undefined)
      return known;
    const placed = this.find(comment);
    this.places.set(cacheKey, placed);
    return placed;
  }
  find(comment) {
    if (comment.anchor.kind !== "line")
      return { place: null, row: null };
    const { shown } = this;
    if (shown === null || shown.lines.length === 0 || shown.file.path !== comment.anchor.path) {
      return {
        place: { kind: "line", group: comment.anchor.group, line: comment.anchor.line, row: -1 },
        row: null
      };
    }
    const { group } = shown.file;
    const found = commentPlace(comment, [{ group, lines: shown.lines }]);
    if (found !== null)
      return { place: found, row: found.row };
    if (group === comment.anchor.group)
      return { place: null, row: null };
    return {
      place: { kind: "line", group: comment.anchor.group, line: comment.anchor.line, row: -1 },
      row: null
    };
  }
  rowOf(comment) {
    const { place, row } = this.place(comment);
    return row === null ? null : { row, place };
  }
  marks() {
    return this.lineMarks((comment) => this.rowOf(comment));
  }
  press(index) {
    const { shown } = this;
    if (shown === null)
      return false;
    return this.pressLine(index, {
      rowOf: (comment) => this.rowOf(comment),
      createAt: (at) => commentOn(shown.file, shown.lines, at)
    });
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/commit.ts
var HOOKS_TIMEOUT = 600000;
var commitRefusal = async (run, { path, on }, all, message) => {
  const git = (...args) => run("git", args, { cwd: path, on, timeout: HOOKS_TIMEOUT });
  const steps = [...all ? [["add", "--all"]] : [], ["commit", `--message=${message}`]];
  for (const step of steps) {
    const { code, stdout, stderr } = await git(...step);
    if (code === 0)
      continue;
    if (all)
      await git("reset", "--quiet", "--", ".");
    return stderr.trim() || stdout.trim();
  }
  return null;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/list-room.ts
var LIST_W = 211;
var LIST_MIN_W = 176;
var LIST_MAX_W = 420;
var DIFF_MIN_W = 240;
var listRoom = (width) => {
  const max = width === 0 ? LIST_MAX_W : Math.max(LIST_MIN_W, Math.min(LIST_MAX_W, width - DIFF_MIN_W));
  return { size: Math.min(LIST_W, max), max, tight: width !== 0 && width < LIST_MIN_W + DIFF_MIN_W };
};

class ListFold {
  width = 0;
  opened = false;
  resize(width) {
    this.width = width;
    if (!listRoom(width).tight)
      this.opened = false;
  }
  shown(kept) {
    return listRoom(this.width).tight ? this.opened : kept;
  }
  show(shown, keep) {
    if (listRoom(this.width).tight)
      this.opened = shown;
    else
      keep(shown);
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/rows.ts
var changeRowKey = (row) => "group" in row ? row.group.kind : `${row.kind}:${row.file.path}`;
var keptFile = (groups, open) => {
  const kept = keptSelection(groups, open && { group: open.kind, path: open.file.path });
  const file = groups.find((g) => g.kind === kept?.group)?.files.find((f) => f.path === kept?.path);
  return kept && file ? { kind: kept.group, file } : null;
};
var rowText = async ({ file }, read) => {
  if (file.fresh) {
    const [text, hash] = await Promise.all([read.file(), read.hash()]);
    const trimmed = hash.trim();
    return { lines: shownLines(newFileLines(text)), version: trimmed === "" ? null : newFileVersion(trimmed) };
  }
  const diff = await read.diff();
  return { lines: shownLines(hunkLines(diff, file.binary)), version: diff === "" ? null : diffVersion(diff) };
};
var changeRows = (groups, folded) => groups.flatMap((group) => {
  const { add, del } = changeTotals(group.files);
  return [
    { group, add, del },
    ...folded.has(group.kind) ? [] : group.files.map((file) => ({ kind: group.kind, file }))
  ];
});

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/send-comments.ts
var sendRefusal = async (branch, folder, comments, read, send) => {
  const paths = [...new Set(comments.map(commentPath))];
  const found = await Promise.all(paths.map(async (path) => [path, await read(path)])).catch(() => null);
  if (found === null)
    return "Couldn't read the changes, so nothing was sent";
  const diffs = new Map(found);
  const placed = comments.map((comment) => ({
    comment,
    place: commentPlace(comment, diffs.get(commentPath(comment)))
  }));
  try {
    await send(commentsMessage({ kind: "branch", branch, folder }, placed));
    return null;
  } catch {
    return "Couldn't send the comments";
  }
};

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/view.ts
import {
  Checkbox,
  h_flex as h_flex7,
  h_resizable,
  Popover as Popover2,
  resizable_panel,
  Textarea as Textarea2,
  v_flex as v_flex5
} from "gpui-base";
import { div as div9, svg as svg5 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/changed-file.ts
import { h_flex as h_flex5 } from "gpui-base";
import { div as div7 } from "gpui-kit";
var lineCounts2 = (t, el, add, del) => el.when(add > 0, (row) => row.child(div7().flex_none().text_size(META).text_color(t.done).child(`+${add}`))).when(del > 0, (row) => row.child(div7().flex_none().text_size(META).text_color(destructiveColor(t)).child(`−${del}`)));
var fileLine = (t, row, path, add, del, mark = null) => {
  const slash = path.lastIndexOf("/");
  const name = slash >= 0 ? path.slice(slash + 1) : path;
  const folder = slash > 0 ? path.slice(0, slash) : "";
  const words = h_flex5().flex_1().min_w(0).items_center().gap(INLINE_GAP).child(div7().flex_initial().min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(name)).when(folder !== "", (el) => el.child(div7().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(folder))).when(folder === "", (el) => el.child(div7().flex_1().min_w(0)));
  return lineCounts2(t, row.child(words).when(mark !== null, (el) => el.child(mark)), add, del);
};

// apps/vibest-herdr-app-layout/src/shared/diff-view.ts
import { h_flex as h_flex6, Scrollbar as Scrollbar2, v_flex as v_flex4 } from "gpui-base";
import { div as div8, list as list2 } from "gpui-kit";
var LINE_HEIGHT = 20 / 14;
var DIGIT_WIDTH = 0.64;
var GUTTER_GAP = 10;
var lineNumber = (t, value, width) => div8().w(width).flex_none().text_right().text_color(t.dim).child(value === undefined ? "" : String(value));
var TINTS = {
  "+": (t) => `${t.done}18`,
  "-": (t) => `${destructiveColor(t)}18`
};
var wrappedLine = (row) => button("line", `${row.kind} ${row.text}`).role("label").tab_stop(false).flex_1().min_w(0).line_height(LINE_HEIGHT).child(div8().flex_1().min_w(0).whitespace_normal().child(row.text));
var diffRow = (t, row, numbers, marked = false) => {
  if (row.kind === "file")
    return readableLine("file", row.text).w_full().px(CONTROL_INSET_X).line_height(LINE_HEIGHT).bg(t.hover).font_medium().text_color(t.foreground);
  if (row.kind === "@")
    return readableLine("hunk", row.text).w_full().pl(numbers * 2 + GUTTER_GAP * 2).line_height(LINE_HEIGHT).bg(t.raised).text_color(t.dim);
  const tint = marked ? t.border : TINTS[row.kind]?.(t) ?? CLEAR;
  return h_flex6().w_full().items_start().gap(GUTTER_GAP).pr(INLINE_GAP).line_height(LINE_HEIGHT).bg(tint).child(lineNumber(t, row.before, numbers)).child(lineNumber(t, row.after, numbers)).child(wrappedLine(row));
};
var noteWrap = (card, inset) => div8().ml(inset).mr(INLINE_GAP).my(INLINE_GAP_TIGHT).child(card);
var diffView = (t, id, diff, lines) => {
  const size = terminalFontSize();
  const numbers = Math.ceil(diff.digits * size * DIGIT_WIDTH) + 2;
  const mono = monoFont();
  const line = (index, { marked, notesFor }) => {
    const row = diff.rows[index];
    const drawn = diffRow(t, row, numbers, marked === index).font_family(mono).text_size(size);
    if (row.before === undefined && row.after === undefined)
      return drawn;
    const cards = notesFor(index);
    return v_flex4().w_full().cursor_pointer().child(drawn.id("row").hover((s) => s.bg(t.hover))).children(cards.map((card) => noteWrap(card, numbers * 2 + GUTTER_GAP * 2)));
  };
  const rows = list2(id, diff.rows.length, String, (index) => lines ? line(index, lines) : diffRow(t, diff.rows[index], numbers).font_family(mono).text_size(size)).size_full();
  return div8().flex_1().min_h(0).w_full().relative().child(lines ? rows.on_item_click((key, cx) => lines.press(Number(key), cx)) : rows).child(Scrollbar2.vertical(id).absolute().inset_0());
};

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/view.ts
var HEADER_H = 36;
var BRANCH_SHRINK = 1000;
var NO_BASE = "No main or origin/main to compare this branch's commits against";
var FILE_ROW_H = 28;
var REFUSED_MAX_H = 160;
var PICKER_W = 320;
var PICKER_MAX_H = 360;
var statusColor = (t, status) => {
  const red = destructiveColor(t);
  return { A: t.done, D: red, U: red, M: t.muted }[status];
};
var branchLabel = (t, option) => v_flex5().min_w(0).child(div9().truncate().text_size(BODY).text_color(t.foreground).child(option.title ?? option.name)).when(option.title !== null, (el) => el.child(div9().truncate().text_size(META).text_color(t.muted).child(option.name)));
var picker = (t, ui) => {
  const shown = ui.shown;
  const named = (el) => el.h(BUTTON_SM_HEIGHT).min_w(0).px(BUTTON_SM_PAD_X).gap(INLINE_GAP_TIGHT).items_center().child(svg5(icon("git-branch")).size(INLINE_ICON).flex_none().text_color(t.muted)).child(oneLine(shown === null ? "Branch" : shown.title ?? shown.name).text_size(BODY).font_medium()).when(shown?.title != null, (row) => row.child(oneLine(shown.name).flex_shrink(BRANCH_SHRINK).text_size(META).text_color(t.muted)));
  if (shown !== null && shown.ref === null && ui.options.length === 1)
    return named(h_flex7().id("changes-branch").accessibility_label(shown.title ?? shown.name));
  const trigger = named(button("changes-branch", "Choose branch or worktree")).rounded(CARD_RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => ui.setPickerOpen(!ui.pickerOpen, cx)).child(svg5(icon("chevron-down")).size(INLINE_ICON).flex_none().text_color(t.dim));
  const hasStart = Boolean(shown?.ref);
  const list = v_flex5().id("changes-branches").role("menu").w(PICKER_W).max_h(PICKER_MAX_H).overflow_y_scroll().p(MENU_PAD).gap(2).rounded(RADIUS).border_1().border_color(t.border).bg(t.popover).shadow_lg().children(ui.options.map((option) => Checkbox.new(`changes-branch-${option.key}`).h_flex().role("menu_item_radio").checked(option.key === shown?.key).accessibility_label([option.title, option.name].filter(Boolean).join(", ")).px(CONTROL_INSET_X).py(INLINE_GAP_TIGHT).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().when(option.key === shown?.key, (el) => el.bg(t.border)).hover((s) => s.bg(t.hover)).on_change((_checked, cx) => ui.pickBranch(option.key, cx)).when(hasStart, (el) => el.child(iconPlace(div9()))).child(branchLabel(t, option)))).when(hasStart, (el) => el.child(menuSeparator(t, "changes-start-separator")).child(menuRow(t, "changes-start-agent", "Start an agent on", false, true, shown.ref).on_click((_e, cx) => ui.startAgent(shown.ref, cx)).child(iconPlace(svg5(icon("terminal")).size(INLINE_ICON).flex_none().text_color(t.muted))).child(menuLabel(`Start an agent on ${shown.ref}`))));
  return Popover2.new("changes-branch-picker").anchor("top_left").open(ui.pickerOpen).on_open_change((open, cx) => ui.setPickerOpen(open, cx)).trigger(h_flex7().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(trigger)).content(list);
};
var emptyNote = (ui) => {
  if (!ui.hasProject)
    return "Open a project to see its changes";
  if (ui.error !== null)
    return ui.error;
  if (ui.loading || ui.shown === null)
    return "Loading changes…";
  if (ui.noBase)
    return NO_BASE;
  return "No changes on this branch";
};
var listRow = (id, name) => h_flex7().id(id).accessibility_label(name).w_full().h(FILE_ROW_H).flex_none().px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer();
var groupHeader = (t, ui, { group, add, del }) => {
  const folded = ui.folded.has(group.kind);
  return lineCounts2(t, listRow(`changes-group-${group.kind}`, controlName(folded ? "Expand" : "Collapse", group.title)).tooltip(group.title).text_size(META).child(iconPlace(chevron(!folded).text_color(t.muted))).child(h_flex7().flex_1().min_w(0).gap(INLINE_GAP_TIGHT).items_center().child(div9().min_w(0).truncate().font_medium().text_color(t.muted).child(group.title)).child(div9().flex_none().text_color(t.muted).child(String(group.files.length)))), add, del);
};
var fileRow = (t, { kind, file: f }, isSeen) => {
  const row = listRow(`change-${kind}-${f.path}`, controlName("Show diff for", f.path)).tooltip(f.path).child(iconPlace(div9().text_size(META).font_medium().text_color(statusColor(t, f.status)).child(f.status)));
  const seen = isSeen ? svg5(icon("check")).size(INLINE_ICON).flex_none().text_color(t.muted) : null;
  return fileLine(t, row, f.path, f.add, f.del, seen);
};
var statusName = { A: "Added", M: "Modified", D: "Deleted", U: "Unmerged" };
var fileHeader = (t, ui, { row, version }) => {
  const { file } = row;
  const isSeen = ui.isSeen(row);
  return h_flex7().h(FILE_ROW_H).flex_none().px(16).gap(INLINE_GAP).items_center().border_b(1).border_color(t.border).tooltip(file.path).child(div9().flex_none().text_size(META).text_color(statusColor(t, file.status)).child(statusName[file.status])).child(div9().flex_1().min_w(0).truncate().text_size(BODY).font_medium().text_color(t.foreground).child(file.path)).when(version !== null, (el) => el.child(inlineIconButton(t, "changes-seen", "circle-check", "Seen", ui.toggleSeen, { on: isSeen }).selected(isSeen).tooltip("Seen")));
};
var fileList = (t, ui) => v_flex5().size_full().p(PANEL_INSET).child(ui.rowList.view(t, {
  id: "changes-list",
  label: "Changed files",
  rows: ui.rows,
  height: FILE_ROW_H,
  draw: (row) => "group" in row ? groupHeader(t, ui, row) : fileRow(t, row, ui.isSeen(row)),
  isOpen: (row) => "file" in row && ui.open?.kind === row.kind && ui.open.file.path === row.file.path,
  activate: (row, cx) => "group" in row ? ui.toggleGroup(row.group.kind, cx) : ui.pickFile(row, cx)
})).when(ui.noBase, (el) => el.child(readable("changes-no-base", NO_BASE).flex_none().p(CONTROL_INSET_X).text_size(BODY).text_color(t.muted)));
var openDiff = (t, ui) => {
  const body = v_flex5().size_full().min_w(0);
  const { page } = ui;
  if (page === null) {
    if (ui.open !== null && !ui.late)
      return body;
    const hint = ui.open === null ? "Select a file to see its changes" : "Loading this diff…";
    return body.child(readable("diff-hint", hint).px(16).py(INLINE_GAP_TIGHT).text_size(BODY).text_color(t.muted));
  }
  return body.child(fileHeader(t, ui, page)).child(untilTurned(diffView(t, `changes-diff-${page.row.kind}-${page.row.file.path}`, page.diff, ui.lines), ui.late));
};
var commitLabel = (ui) => {
  if (ui.committing)
    return "Committing…";
  return ui.toCommit?.staged ? `Commit ${ui.toCommit.count} staged` : `Commit all ${ui.toCommit?.count}`;
};
var commitField = (t, state) => h_flex7().flex_1().min_w(0).min_h(32).px(12).items_center().rounded(CARD_RADIUS).border_1().border_color(t.input).bg(t.background).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(Textarea2.new(state).accessibility_label("Commit message").w_full().border_0().bg(CLEAR).text_size(BODY).text_color(t.foreground));
var commitBox = (t, ui) => h_flex7().gap(INLINE_GAP).items_center().child(commitField(t, ui.message)).child(actionPill(t, "changes-commit", commitLabel(ui), commitLabel(ui), false, ui.committing || ui.message.value().trim() === "", ui.commit));
var commitRefused = (t, why) => div9().id("changes-refused").max_h(REFUSED_MAX_H).overflow_y_scroll().px(CONTROL_INSET_X).text_size(META).text_color(destructiveColor(t)).whitespace_normal().child(`Commit failed: ${why}`);
var foot = (t, ui) => v_flex5().flex_none().gap(INLINE_GAP_TIGHT).px(PANEL_INSET).py(INLINE_GAP_TIGHT).border_t(1).border_color(t.border).when(hasComments(ui.comments), (el) => el.child(commentsView(t, ui.comments))).when(ui.refused !== null, (el) => el.child(commitRefused(t, ui.refused))).when(ui.toCommit !== null, (el) => el.child(commitBox(t, ui))).when(ui.next !== null, (el) => {
  const { label, disabled } = ui.next;
  return el.child(h_flex7().justify_end().child(actionPill(t, "changes-next", label, div9().min_w(0).truncate().child(label), true, disabled, ui.goOn).flex_initial().min_w(0).tooltip(label)));
});
var changesView = (t, ui) => {
  const hasFiles = ui.rows.length > 0;
  return v_flex5().id("changes").size_full().on_size_change((size, cx) => ui.resize(size.width, cx)).min_h(0).overflow_hidden().text_color(t.foreground).text_size(BODY).child(h_flex7().h(HEADER_H).flex_none().px(PANEL_INSET).gap(INLINE_GAP_TIGHT).items_center().border_b(1).border_color(t.border).child(div9().flex_1().min_w(0).when(ui.hasProject, (el) => el.child(picker(t, ui)))).when(ui.hasProject, (el) => el.child(iconButton(t, "changes-refresh", "refresh-cw", "Refresh changes", ui.refresh).tooltip("Refresh changes"))).when(hasFiles, (el) => {
    const label = ui.listShown ? "Hide files" : "Show files";
    return el.child(iconButton(t, "changes-toggle-list", "panel-right", label, (cx) => ui.showList(!ui.listShown, cx), {
      on: ui.listShown
    }).tooltip(label));
  })).when(!hasFiles, (el) => el.child(readable("changes-note", emptyNote(ui)).px(16).py(INLINE_GAP).text_color(t.muted))).when(hasFiles && ui.listShown, (el) => el.child(h_resizable("changes-body").flex_1().min_h(0).child(resizable_panel().child(openDiff(t, ui))).child(resizable_panel().size(ui.list.size).size_range(LIST_MIN_W, ui.list.max).child(fileList(t, ui))))).when(hasFiles && !ui.listShown, (el) => el.child(div9().flex_1().min_h(0).size_full().child(openDiff(t, ui)))).when(hasComments(ui.comments) || ui.toCommit !== null || ui.next !== null, (el) => el.child(foot(t, ui)));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/index.ts
var CHILD = "changes";
var REFRESH_MS = 1e4;
var TICK_MS = 1000;
var WATCH_MS = 2000;
var PULL_MS = 60000;
var MESSAGE_ROWS = 8;
var PATCH = [
  "--no-ext-diff",
  "--no-textconv",
  "--no-color",
  "--full-index",
  "--no-renames",
  "--src-prefix=a/",
  "--dst-prefix=b/"
];
var selection = ({ kind, file }) => ({ group: kind, path: file.path });

class Changes extends View {
  cx;
  feed;
  target = null;
  picks = new Map;
  requested = new Map;
  pickerOpen = false;
  fold = new ListFold;
  history = null;
  lists = [];
  shown = null;
  groups = [];
  rows = [];
  rowList;
  writing = false;
  open = null;
  base = null;
  page = null;
  late = false;
  commenting;
  folded = new Set;
  loading = false;
  error = null;
  at = 0;
  touched = false;
  watched = null;
  message;
  committing = false;
  refused = null;
  github = new GitHub(exec2);
  asked = null;
  checkedRemote = null;
  errands = new Errands;
  init(_props, cx) {
    this.cx = cx;
    this.rowList = new RowList(cx.focus_handle(), changeRowKey);
    this.feed = new SharedVibestState;
    this.message = TextareaState.new({ placeholder: "Commit message", rows: 1 });
    this.message.set_auto_grow(1, MESSAGE_ROWS);
    this.message.on("change", (_e, changed) => changed.notify());
    this.message.on("submit", (e, submitted) => {
      if (!e.shift)
        this.commit(submitted);
    });
    this.message.on("focus", () => this.typing(true));
    this.message.on("blur", () => this.typing(false));
    this.commenting = new Commenting(TextareaState.new({ placeholder: "What is wrong here?", rows: 2 }), (on) => this.typing(on));
    if (checking3())
      return;
    cx.timer.every(TICK_MS, (tick) => {
      if (this.target !== null && panelShows(CHILD) && !this.loading && this.due())
        tick.notify();
    });
  }
  typing(on) {
    this.writing = on;
    setPanelFocus(CHILD, on || this.rowList.focused);
  }
  close() {
    this.unwatch();
    this.message.release();
    this.commenting.release();
    this.rowList.close();
    setPanelFocus(CHILD, false);
  }
  due() {
    return this.at === 0 || Date.now() - this.at > (this.touched ? WATCH_MS : REFRESH_MS);
  }
  follow(place) {
    const before = this.target;
    const owners = new Set(before?.place.owners.map((o) => o.directory));
    const next = nextTarget(before, place, this.picks);
    this.target = next;
    if (next !== null && next === before) {
      if (next.place.owners.some((o) => !owners.has(o.directory)))
        this.at = 0;
      return;
    }
    this.unwatch();
    this.lists = [];
    this.shown = null;
    this.commenting.show(null);
    this.setGroups([]);
    this.open = null;
    this.show(null);
    this.loading = false;
    this.error = null;
    this.refused = null;
    this.at = 0;
    this.checkedRemote = null;
  }
  setGroups(groups) {
    this.groups = groups;
    this.rows = changeRows(groups, this.folded);
  }
  refresh() {
    const target = this.target;
    if (target === null || this.loading)
      return;
    this.loading = true;
    this.at = Date.now();
    this.touched = false;
    this.cx.spawn(async (task) => {
      try {
        const { place, picked } = target;
        const lists = await Promise.all(place.repositories.map(async ({ path, label }) => {
          const [porcelain, heads] = await Promise.all([
            git(path, place.on, ["worktree", "list", "--porcelain"]),
            git(path, place.on, ["for-each-ref", "--format=%(refname:short)", "refs/heads"])
          ]);
          return { path, label, worktrees: parseWorktrees(porcelain), branches: heads.split(`
`).filter(Boolean) };
        }));
        const branch = shownBranch(lists.flatMap((list) => repositoryOptions(list, [])), place.wanted, picked);
        if (branch === null)
          throw new Error("no worktree");
        const where = { path: branch.path, on: place.on };
        const base = compareBase(await git(branch.path, place.on, ["for-each-ref", "--format=%(refname)%09%(symref)", ...BASE_REFS]));
        const commits = base === null ? null : await commitRange(where.path, where.on, base, branch.ref ?? "HEAD");
        const working = branch.ref === null;
        const [staged, unstaged, committed, unpushed] = await Promise.all([
          working ? readChanged(where.path, where.on, ["--cached"], false) : [],
          working ? readChanged(where.path, where.on, [], true) : [],
          commits === null ? [] : readChanged(where.path, where.on, commits.range, false),
          working && commits !== null ? git(where.path, where.on, ["rev-list", "--count", "HEAD", "--not", "--remotes"]) : "0"
        ]);
        const groups = fileGroups(staged, unstaged, commits === null || base === null ? null : { count: commits.count, base, files: committed });
        const shown = { key: branch.key, ...where, commits: commits?.range ?? null, unpushed: unpushed.trim() !== "0" };
        const judged = seenIn(reviewKey(place.environmentId, lists, branch.key)).filter(({ file }) => working || file.group === "commits");
        const now = await this.versions(shown, groups, judged);
        if (this.target !== target)
          return;
        this.lists = lists;
        this.shown = shown;
        this.commenting.show(this.reviewKey());
        this.commenting.followSeen(judged, now);
        this.setGroups(groups);
        this.base = base;
        const here = this.worktree();
        if (here !== null && base?.startsWith("origin/") && this.remote(here.place, here.path) === null && this.checkedRemote !== here.path) {
          this.checkedRemote = here.path;
          requestProjectsRefresh(here.place.environmentId);
        }
        this.findPull();
        this.open = keptFile(this.groups, this.open);
        if (this.open === null)
          this.show(null);
        else
          await this.load(this.open, target);
        this.error = null;
        this.watch(branch.path, place.on);
      } catch {
        if (this.target === target)
          this.error = "Can't read this branch's changes";
      } finally {
        if (this.target === target)
          this.loading = false;
        task.notify();
      }
    });
  }
  readDiff({ path, on, commits }, group, files) {
    const byGroup = {
      staged: ["--cached"],
      unstaged: [],
      commits: commits ?? []
    };
    return git(path, on, ["-c", "core.quotepath=false", "diff", ...byGroup[group], ...PATCH, "--", ...files]);
  }
  readText(shown, row) {
    const { path, on } = shown;
    return rowText(row, {
      file: () => readTextFile2(`${path}/${row.file.path}`, { on }),
      hash: () => git(path, on, ["hash-object", "--", row.file.path]),
      diff: () => this.readDiff(shown, row.kind, [row.file.path])
    });
  }
  async versions(shown, groups, seen) {
    const paths = new Set(seen.map(({ file }) => file.path));
    const read = groups.map(async ({ kind, files }) => {
      const asked = files.filter((file) => paths.has(file.path));
      const fresh = asked.filter((file) => file.fresh).map((file) => file.path);
      const changed = asked.filter((file) => !file.fresh).map((file) => file.path);
      const [hashes, diff] = await Promise.all([
        fresh.length === 0 ? "" : git(shown.path, shown.on, ["hash-object", "--", ...fresh]),
        changed.length === 0 ? "" : this.readDiff(shown, kind, changed)
      ]);
      const lines = hashes.split(`
`);
      return [
        ...fresh.flatMap((path, i) => {
          const hash = lines[i]?.trim() ?? "";
          return hash === "" ? [] : [{ file: { group: kind, path }, version: newFileVersion(hash) }];
        }),
        ...diffVersions(diff, kind, changed)
      ];
    });
    return (await Promise.all(read)).flat();
  }
  fileDiffs(shown, path) {
    const rows = this.groups.flatMap(({ kind, files }) => files.filter((file) => file.path === path).map((file) => ({ kind, file })));
    return Promise.all(rows.map(async (row) => ({ group: row.kind, lines: (await this.readText(shown, row)).lines })));
  }
  async load(open, target) {
    if (this.shown === null)
      return;
    const text = await this.readText(this.shown, open).catch((error) => {
      if (open.file.fresh)
        return { lines: shownLines(newFileLines(null)), version: null };
      throw error;
    });
    if (this.target === target && this.open === open)
      this.show(open, text);
  }
  watch(path, on) {
    if (on !== null || this.watched?.path === path)
      return;
    this.unwatch();
    const watched = { path, pending: null };
    this.watched = watched;
    this.cx.spawn(async () => {
      try {
        while (this.watched === watched) {
          watched.pending = watchFolder(path);
          const changed = await watched.pending;
          if (changed.length > 0)
            this.touched = true;
        }
      } catch {
        if (this.watched === watched)
          this.watched = null;
      }
    });
  }
  unwatch() {
    this.watched?.pending?.cancel();
    this.watched = null;
  }
  show(row, { lines, version } = { lines: [], version: null }) {
    this.late = false;
    this.page = row && { row, diff: diffOf(diffRows(lines)), version };
    this.commenting.look(row && { file: selection(row), lines });
  }
  toggleSeen(cx) {
    const { page } = this;
    if (page === null || page.version === null)
      return;
    this.commenting.toggleSeen(selection(page.row), page.version);
    cx.notify();
  }
  loadOwners(place) {
    const detached = this.lists.flatMap(({ worktrees }) => worktrees.filter((w) => w.branch === null).map((w) => w.path));
    const key = JSON.stringify([place.project, ...detached]);
    if (detached.length === 0 || this.history?.key === key)
      return;
    this.history = { project: place.project, key, owners: [] };
    this.cx.spawn(async (task) => {
      const owners = await worktreeOwners(place.projectId, place.environmentId).catch(() => []);
      if (this.history?.key === key)
        this.history.owners = owners;
      task.notify();
    });
  }
  startAgent(branch, cx) {
    const place = this.target?.place;
    const { chosen } = panelProject(this.feed.state);
    if (!place || !chosen)
      return;
    this.pickerOpen = false;
    startWithTask(chosen.group, branchTask(branch), place.environmentId);
    cx.notify();
  }
  pickBranch(key, cx) {
    const target = this.target;
    this.pickerOpen = false;
    if (target !== null)
      this.picks.set(target.place.project, key);
    cx.notify();
  }
  pickFile(open, cx) {
    const target = this.target;
    if (target === null || this.open !== null && changeRowKey(this.open) === changeRowKey(open))
      return;
    this.open = open;
    this.cx.timer.after(LATE_MS, (later) => {
      if (this.open !== open || this.page?.row === open)
        return;
      this.late = true;
      later.notify();
    });
    this.cx.spawn(async (task) => {
      await this.load(open, target).catch(() => {
        if (this.target === target && this.open === open)
          this.show(open, { lines: ["Cannot preview this diff (too large or unreadable)"], version: null });
      });
      task.notify();
    });
    cx.notify();
  }
  readAgain() {
    this.at = 0;
    if (this.asked !== null)
      this.asked.at = 0;
  }
  worktree() {
    const { target, shown } = this;
    if (target === null || shown === null)
      return null;
    for (const list of this.lists) {
      const tree = list.worktrees.find((each) => each.path === shown.key);
      if (tree)
        return { place: target.place, shown, tree, path: list.path };
    }
    return null;
  }
  remote({ projectId, environmentId }, path) {
    const project = this.feed.state.projects.find((each) => each.environmentId === environmentId && each.project.projectId === projectId);
    const repository = project?.project.repositories.find((each) => each.path === path);
    return repository?.identity ? { github: githubRepositories([repository])[0]?.name ?? null } : null;
  }
  pullPlace() {
    const here = this.worktree();
    const github = here && this.remote(here.place, here.path)?.github;
    const branch = here?.tree.branch;
    if (!here || !github || !branch || this.base !== null && baseName(this.base) === branch)
      return null;
    return {
      key: JSON.stringify([here.place.on, here.path, branch]),
      on: here.place.on,
      cwd: here.path,
      github,
      branch
    };
  }
  findPull() {
    if (!panelShows(CHILD))
      return;
    const where = this.pullPlace();
    if (where === null)
      return;
    if (this.asked?.key !== where.key)
      this.asked = { key: where.key, at: 0, answered: false, failed: false, pull: null };
    const asked = this.asked;
    if (Date.now() - asked.at < PULL_MS)
      return;
    asked.at = Date.now();
    this.cx.spawn(async (task) => {
      try {
        const place = { on: where.on, cwd: where.cwd, owners: [], repositories: [] };
        asked.pull = await this.github.branchPull(place, where.github, where.branch);
        asked.failed = false;
      } catch {
        asked.failed = true;
      }
      asked.answered = true;
      task.notify();
    });
  }
  next() {
    const here = this.worktree();
    const remote = here && this.remote(here.place, here.path);
    if (!here || !remote)
      return null;
    const where = this.pullPlace();
    const asked = where === null ? null : this.asked;
    if (where !== null && (asked?.key !== where.key || !asked.answered))
      return null;
    return changesNext({
      machine: here.place.environmentId,
      folder: here.tree.path,
      hasOthers: this.lists.length > 1,
      branch: here.tree.branch,
      tip: here.tree.head,
      base: this.base,
      hasChanges: this.groups.some((group) => group.kind !== "commits"),
      hasCommits: this.groups.some((group) => group.kind === "commits"),
      unpushed: here.shown.unpushed,
      canOpen: remote.github !== null && !asked?.failed,
      pull: asked?.pull ?? null
    });
  }
  activePlace() {
    const { chosen } = panelProject(this.feed.state);
    return resolveChangesPlace(this.feed.state, chosen?.group ?? null, this.requested, () => worktreePlace(this.feed.state));
  }
  goOn(cx) {
    const next = this.next();
    const place = this.activePlace();
    if (next === null || place === null)
      return;
    if (next.kind === "show")
      showPanelPull(next.pull.url, place.on);
    else
      this.errands.ask(next.errand, this.feed.state, this.errandPlace(place), this.cx);
    cx.notify();
  }
  errandPlace(place) {
    return {
      place,
      worktrees: this.lists.flatMap((list) => list.worktrees.map((tree) => tree.path)),
      folder: this.worktree()?.tree.path ?? null
    };
  }
  reviewKey() {
    const { target, shown } = this;
    return target && shown && reviewKey(target.place.environmentId, this.lists, shown.key);
  }
  worker() {
    const place = this.activePlace();
    return place && workerAt(this.feed.state, this.errandPlace(place));
  }
  openCommentFile(comment, cx) {
    if (comment.anchor.kind !== "line" || comment.anchor.group === null)
      return;
    const row = keptFile(this.groups, { kind: comment.anchor.group, file: { path: comment.anchor.path } });
    if (row?.file.path === comment.anchor.path)
      this.pickFile(row, cx);
  }
  commentsUi() {
    const state = this.feed.state;
    const { chosen, groups, sessions } = panelProject(state);
    const worker = this.worker();
    const focus = focusedVibestSession(groups, sessions, panes4());
    const openSession = focus !== null && chosen !== null && focus.group.key === chosen.group.key ? focus.session : null;
    const openSessionKey = focus === null ? null : sessionKey(focus.session.session);
    return this.commenting.ui({
      state,
      sessions: chosen?.group.sessions ?? [],
      fallbackAgent: worker ?? openSession,
      openSessionKey,
      placeOf: (comment) => this.commenting.place(comment).place,
      onOpen: (comment, cx) => {
        this.openCommentFile(comment, cx);
        cx.notify();
      },
      onEdit: (id, cx) => {
        const found = this.commenting.review.comments.find((each) => each.id === id);
        if (found)
          this.openCommentFile(found, cx);
        this.commenting.edit(id);
        cx.notify();
      },
      onSend: (agent, cx) => this.sendComments(agent, cx)
    });
  }
  sendComments(agent, cx) {
    const { commenting, shown } = this;
    const key = this.reviewKey();
    const { chosen } = panelProject(this.feed.state);
    if (shown === null || key === null || chosen === null || commenting.sending || commenting.review.writing !== null) {
      return;
    }
    const went = unsentComments(commenting.review);
    if (went.length === 0)
      return;
    const { name } = reviewed(this.lists, shown.key);
    commenting.sending = true;
    this.cx.spawn(async (task) => {
      const refused = await sendRefusal(name, shown.path, went, (path) => this.fileDiffs(shown, path), async (message) => {
        await sendMessage(agent.session, message);
        commenting.sent(key, went);
        showSession(agent, chosen.group);
      });
      if (refused !== null)
        notify3({ title: refused, level: "error" });
      commenting.sending = false;
      task.notify();
    });
    cx.notify();
  }
  nextButton() {
    const next = this.next();
    if (next === null)
      return null;
    if (next.kind === "show")
      return { label: `Pull request #${next.pull.number}`, disabled: false };
    const disabled = this.errands.isUnderWay(next.errand);
    return { label: disabled ? ASKED : next.errand.label, disabled };
  }
  commit(cx) {
    const { shown, groups } = this;
    const files = filesToCommit(groups);
    const message = this.message.value();
    if (shown === null || files === null || this.committing || message.trim() === "")
      return;
    const conflicted = groups.some((group) => group.files.some((file) => file.status === "U"));
    this.committing = true;
    this.refused = null;
    this.cx.spawn(async (task) => {
      const refused = await commitRefusal(exec2, shown, !files.staged && !conflicted, message.trim()).catch(String);
      this.committing = false;
      this.readAgain();
      if (refused === null) {
        if (this.message.value() === message)
          this.message.set_value("");
        notify3({ title: "Committed", level: "success" });
      } else if (this.shown?.path === shown.path)
        this.refused = refused;
      task.notify();
    });
    cx.notify();
  }
  render() {
    if (!checking3()) {
      const { chosen } = panelProject(this.feed.state);
      const signal = panelShows(CHILD) ? takeChangesTarget() : null;
      applyChangesSignal(this.requested, chosen?.group.key ?? null, signal);
      const place = this.activePlace();
      if (signal !== null && place !== null)
        this.picks.delete(place.project);
      this.follow(place);
      setPanelFocus(CHILD, this.rowList.focused || this.writing);
      if (this.errands.someEnded(this.feed.state))
        this.readAgain();
      if (panelShows(CHILD)) {
        if (this.target !== null && this.due())
          this.refresh();
        const where = this.pullPlace();
        if (where !== null && (this.asked?.key !== where.key || !this.asked.answered && this.asked.at === 0)) {
          this.findPull();
        }
      } else {
        this.checkedRemote = null;
      }
    }
    const place = this.target?.place;
    if (this.pickerOpen && place)
      this.loadOwners(place);
    const owners = place?.owners ?? [];
    const known = this.history && this.history.project === place?.project ? [...owners, ...this.history.owners] : owners;
    const options = this.lists.flatMap((list) => repositoryOptions(list, known));
    const t = themeColors();
    const comments = this.commentsUi();
    const lines = diffLinesUi(t, this.commenting.marks(), (index, cx) => {
      if (this.commenting.press(index))
        cx.notify();
    });
    return changesView(t, {
      list: listRoom(this.fold.width),
      resize: (width, cx) => {
        this.fold.resize(width);
        cx.notify();
      },
      hasProject: this.target !== null,
      options,
      shown: options.find((o) => o.key === this.shown?.key) ?? null,
      rows: this.rows,
      rowList: this.rowList,
      noBase: this.shown !== null && this.base === null,
      open: this.open,
      page: this.page,
      late: this.late,
      isSeen: (row) => this.commenting.isSeen(selection(row)),
      toggleSeen: (cx) => this.toggleSeen(cx),
      lines,
      comments,
      folded: this.folded,
      listShown: this.fold.shown(readPanel().changesListHidden !== true),
      toCommit: filesToCommit(this.groups),
      message: this.message,
      committing: this.committing,
      refused: this.refused,
      commit: (cx) => this.commit(cx),
      next: this.nextButton(),
      goOn: (cx) => this.goOn(cx),
      loading: this.loading,
      error: this.error,
      pickerOpen: this.pickerOpen,
      setPickerOpen: (open, cx) => {
        this.pickerOpen = open;
        cx.notify();
      },
      pickBranch: (key, cx) => this.pickBranch(key, cx),
      startAgent: (branch, cx) => this.startAgent(branch, cx),
      pickFile: (open, cx) => this.pickFile(open, cx),
      toggleGroup: (kind, cx) => {
        if (!this.folded.delete(kind))
          this.folded.add(kind);
        this.setGroups(this.groups);
        cx.notify();
      },
      showList: (listShown, cx) => {
        this.fold.show(listShown, (shown) => updatePanel({ changesListHidden: !shown }));
        cx.notify();
      },
      refresh: (cx) => {
        if (this.target !== null)
          requestProjectsRefresh(this.target.place.environmentId);
        this.readAgain();
        this.refresh();
        cx.notify();
      }
    });
  }
}
export {
  Changes as default
};
