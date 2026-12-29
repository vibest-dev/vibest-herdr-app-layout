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

// packages/state/src/content-search.ts
var CONTENT_LIMIT = 100;
var BEFORE = 120;
var AFTER = 160;
var contentHit = (row, query) => {
  const [, path, number, rest] = /^([^\0]*)\0(\d+)[\0:](.*)$/s.exec(row) ?? [];
  if (path === undefined || number === undefined || rest === undefined)
    return null;
  const at = Math.max(0, rest.toLowerCase().indexOf(query));
  const end = at + query.length;
  return {
    path: path.replace(/^\.\//, ""),
    line: Number(number),
    before: cap(Array.from(rest.slice(0, at).trimStart()).reverse(), BEFORE).shown.reverse().join(""),
    match: rest.slice(at, end),
    after: cap(Array.from(rest.slice(end).trimEnd()), AFTER).shown.join("")
  };
};
var contentMatches = (output, query) => {
  const words = query.toLowerCase();
  const hits = [];
  for (const row of output.split(`
`)) {
    const hit = contentHit(row, words);
    if (hit === null)
      continue;
    if (hits.length === CONTENT_LIMIT)
      return { hits, more: true };
    hits.push(hit);
  }
  return { hits, more: false };
};
var lineRange = (text, line) => {
  const lines = text.split(`
`);
  const start = lines.slice(0, line - 1).reduce((sum, each) => sum + each.length + 1, 0);
  return { start: Math.min(start, text.length), end: Math.min(start + (lines[line - 1]?.length ?? 0), text.length) };
};
var hitRange = (text, { line, before, match }) => {
  const whole = lineRange(text, line);
  const at = text.slice(whole.start, whole.end).indexOf(before + match);
  if (at === -1)
    return whole;
  const start = whole.start + at + before.length;
  return { start, end: start + match.length };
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
var treeRoot = (file, repo) => file?.project ? {
  key: JSON.stringify(["project", file.project.directory, file.on]),
  cwd: file.project.directory,
  on: file.on,
  project: file.project
} : repo();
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
var trimTrailingSlash = (value) => value.length > 1 ? value.replace(/\/+$/, "") : value;
var relativeFilePath = (file, cwd) => {
  const directory = file.project?.directory ?? cwd;
  if (!directory)
    return null;
  const prefix = directory.endsWith("/") ? directory : directory + "/";
  return file.path.startsWith(prefix) ? file.path.slice(prefix.length) : null;
};
var fileBreadcrumb = (filePath, rootCwd) => {
  const cleanFile = trimTrailingSlash(filePath);
  if (!cleanFile)
    return [];
  const cleanRoot = rootCwd ? trimTrailingSlash(rootCwd) : "";
  if (cleanRoot && (cleanFile === cleanRoot || cleanFile.startsWith(`${cleanRoot}/`))) {
    const rootLabel = cleanRoot.split("/").filter(Boolean).pop() ?? cleanRoot;
    const rel = cleanFile === cleanRoot ? "" : cleanFile.slice(cleanRoot.length + 1);
    const parts = rel ? rel.split("/").filter(Boolean) : [];
    const segments = [{ label: rootLabel, relPath: "", isFile: false }];
    for (let i = 0;i < parts.length; i++) {
      segments.push({
        label: parts[i] ?? "",
        relPath: parts.slice(0, i + 1).join("/"),
        isFile: i === parts.length - 1
      });
    }
    return segments;
  }
  const parts = cleanFile.split("/").filter(Boolean);
  const shown = parts.slice(-3);
  return shown.map((label, i) => ({
    label,
    relPath: "",
    isFile: i === shown.length - 1
  }));
};
var breadcrumbMenus = (file, cwd) => {
  const root = file.project?.directory ?? cwd;
  const parts = fileBreadcrumb(file.path, root);
  const paths = file.path.split("/");
  return parts.map(({ label, isFile }, i) => {
    const path = paths.slice(0, paths.length - parts.length + i + 1).join("/");
    return {
      label: i === 0 && file.project ? file.project.label : label,
      path,
      isFile,
      directory: isFile ? path.slice(0, path.lastIndexOf("/")) || "/" : path
    };
  });
};
var MARK_PRIORITY = new Map([
  ["U", 4],
  ["D", 3],
  ["M", 2],
  ["A", 1]
]);
var markRank = (mark) => mark ? MARK_PRIORITY.get(mark) ?? 0 : 0;
var dirtyFolderMarks = (marks, rootCwd) => {
  const out = {};
  if (!rootCwd)
    return out;
  const cleanRoot = trimTrailingSlash(rootCwd);
  const prefix = `${cleanRoot}/`;
  for (const [fullPath, mark] of Object.entries(marks)) {
    if (!fullPath.startsWith(prefix))
      continue;
    const parts = fullPath.slice(prefix.length).split("/").filter(Boolean);
    for (let i = 1;i < parts.length; i++) {
      const folder = parts.slice(0, i).join("/");
      if (markRank(mark) > markRank(out[folder]))
        out[folder] = mark;
    }
  }
  return out;
};
var MUTED_ENTRIES = new Set(["node_modules", "dist", "build", "target", ".turbo", ".next", ".cache", ".DS_Store"]);
var isMutedTreeEntry = (name) => MUTED_ENTRIES.has(name);
var subsequenceSpan = (haystack, needle) => {
  let first = -1;
  let cursor = 0;
  for (let i = 0;i < needle.length; i++) {
    const found = haystack.indexOf(needle[i] ?? "", cursor);
    if (found < 0)
      return -1;
    if (first < 0)
      first = found;
    cursor = found + 1;
  }
  return cursor - first;
};
var filterRepoFiles = (paths, query, limit = 80) => {
  const q = query.trim().toLowerCase();
  if (q === "")
    return paths.slice(0, limit);
  const ranked = [];
  for (const path of paths) {
    const lower = path.toLowerCase();
    const slash = lower.lastIndexOf("/");
    const name = slash >= 0 ? lower.slice(slash + 1) : lower;
    if (name.startsWith(q)) {
      ranked.push({ path, tier: 0, secondary: name.length, tie: path.length });
      continue;
    }
    const nameAt = name.indexOf(q);
    if (nameAt >= 0) {
      ranked.push({ path, tier: 1, secondary: nameAt, tie: name.length });
      continue;
    }
    const pathAt = lower.indexOf(q);
    if (pathAt >= 0) {
      ranked.push({ path, tier: 2, secondary: pathAt, tie: path.length });
      continue;
    }
    const span = subsequenceSpan(lower, q);
    if (span >= 0) {
      ranked.push({ path, tier: 3, secondary: span, tie: path.length });
    }
  }
  ranked.sort((a, b) => a.tier - b.tier || a.secondary - b.secondary || a.tie - b.tie || a.path.length - b.path.length || a.path.localeCompare(b.path));
  return ranked.slice(0, limit).map((item) => item.path);
};

// packages/state/src/file-tree.ts
var PER_FOLDER = 500;
var TOTAL = 5000;
var REPO_FILES_LIMIT = 4000;
var folderEntries = (listing) => {
  const fields = listing.split("\x00");
  const out = [];
  for (let i = 0;i + 1 < fields.length; i += 2)
    out.push({ name: fields[i + 1], dir: fields[i] === "d" });
  return out;
};
var fileMarks = (top, status) => {
  const marks = {};
  const { shown, more } = cap(status.split("\x00").filter(Boolean), TOTAL);
  for (const entry of shown) {
    const xy = entry.slice(0, 2);
    marks[`${top.trim()}/${entry.slice(3)}`] = xy === "??" || xy.includes("A") ? "A" : xy.includes("U") ? "U" : xy.includes("D") ? "D" : "M";
  }
  return { marks, more };
};
var listed = (files) => {
  const { shown, more } = cap(files, REPO_FILES_LIMIT);
  return { files: shown, more };
};
var trackedFiles = (listing) => listed(listing.split("\x00").filter(Boolean));
var foundFiles = (listing) => listed(listing.split(`
`).map((line) => line.trim()).filter(Boolean));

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
var visibleDoc = (state) => isPanelTab(state.active) ? null : state.active;
var visibleFile = (state) => {
  const doc = visibleDoc(state);
  return doc && !doc.pull && !doc.issue ? doc : null;
};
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

// apps/vibest-herdr-app-layout/src/mods/vibest-files/index.ts
import { h_flex as h_flex7, h_resizable as h_resizable2, Input, InputState, resizable_panel as resizable_panel2, v_flex as v_flex5 } from "gpui-base";
import {
  div as div9,
  svg as svg6,
  View
} from "gpui-kit";
import { checking as checking4, exec as exec5, nextCommand } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex2, v_flex } from "gpui-base";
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
var CLEAR = "#00000000";
var PANEL_INSET = 8;
var CONTROL_INSET_X = 8;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var MENU_ROW_H = 28;
var MENU_PAD = 4;
var TOOLBAR_HEIGHT = 36;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};
var panelDivider = (t, el, edge = "bottom") => (edge === "left" ? el.border_l(1) : el.border_b(1)).border_color(t.border);

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div as div2, image, svg } from "gpui-kit";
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

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var HIT_BOX = 24;
var CHROME_ICON = 16;
var INLINE_ICON = 14;
var icon = (name) => name.endsWith(".svg") ? name : `mods/vibest-sidebar/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.border)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_SIZE = 14;
var terminalFont = () => String(settings().font ?? "");
var terminalFontSize = () => Number(settings().font_size ?? HERDR_TERMINAL_SIZE);
var TITLE = 16;
var BODY = 14;
var META = 12;

// apps/vibest-herdr-app-layout/src/shared/card.ts
var iconPlace = (sign) => h_flex2().w(CHROME_ICON).flex_none().items_center().justify_center().child(sign);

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

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
import { exec, notify as notify2, openOverlay as openOverlay3, run as run3, setShared as setShared8, shared as shared10, spaces as spaces5, terminals as terminals2, window as window3 } from "herdr";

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
var fileTreeContextItems = (input) => {
  const { file, relPath, isDir, isMac } = input;
  const { path: fullPath, on } = file;
  const items = [];
  if (!isDir) {
    items.push({
      kind: "action",
      id: "file-tree-open",
      label: "Open",
      icon: "file-text",
      action: { kind: "open-file", file }
    }, { kind: "separator" });
  }
  items.push({
    kind: "action",
    id: "file-tree-copy-rel",
    label: "Copy relative path",
    icon: "files",
    action: { kind: "copy-text", text: relPath }
  }, {
    kind: "action",
    id: "file-tree-copy-full",
    label: "Copy full path",
    icon: "file-text",
    action: { kind: "copy-text", text: fullPath }
  });
  if (isMac && on === null) {
    items.push({
      kind: "action",
      id: "file-tree-reveal-finder",
      label: "Reveal in Finder",
      icon: "folder",
      action: { kind: "open-finder", path: fullPath, reveal: !isDir }
    });
  }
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

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared, shared } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
var OPEN_MENU_KEY = SIGNAL.openMenu;
var openMenu = (spec) => {
  const menu = `${Date.now()}:${Math.random()}`;
  setShared(OPEN_MENU_KEY, menu);
  openOverlay({ ...spec, props: { ...spec.props, menu } });
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared7, window as window2 } from "herdr";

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
import { setShared as setShared2, shared as shared2 } from "herdr";
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared2(FOCUS_KEY) ?? ""));
var setPanelFocus = (mod, focused) => {
  const current = readFocusMap();
  const { next, changed } = updatePanelFocus(current, mod, focused);
  if (!changed)
    return;
  setShared2(FOCUS_KEY, anyPanelFocused(next) ? JSON.stringify(next) : "");
};
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared2(FOCUS_KEY, "");
};
var markPanelClosedNow = () => {
  setShared2(CLOSED_AT_KEY, String(Date.now()));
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
import { checking, panes, shared as shared6, spaces as spaces2 } from "herdr";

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

// packages/state/src/asked.ts
var ACTIONS = new Map([
  ["command", "Run a command"],
  ["edit", "Edit a file"],
  ["read", "Read a file"],
  ["search", "Search"],
  ["web", "Access the web"],
  ["agent", "Start an agent"]
]);

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared4, shared as shared4, spaces } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/view-state.ts
import { setShared as setShared3, shared as shared3 } from "herdr";
var storedAt = (key) => {
  const value = shared3(key);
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
      setShared3(slot.key, slot.serialize(value));
    },
    setIfChanged: (value) => {
      const next = slot.serialize(value);
      if (next !== storedAt(slot.key))
        setShared3(slot.key, next);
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
var readProjectTabs = () => viewState.projectTabs.get();
var activeFocus = () => resolveActiveFocus(focused(), spaces());
var mainPage = () => {
  const value = shared4(SIGNAL.starting);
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
import { appHome, home, readTextFile, setShared as setShared5, shared as shared5, terminals } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/vibest-feed.ts
var STATE = "vibest.environment.state";
var HARNESSES = "vibest.environment.harnesses";
var ISSUES = "vibest.environment.issues";
var REPLIES = "vibest.environment.replies";
var CONNECTING = "Connecting…";

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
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
    const raw = String(shared5(STATE) ?? "");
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
    const raw = String(shared5(HARNESSES) ?? "");
    if (raw !== this.listsRaw) {
      this.listsRaw = raw;
      this.lists = harnessListsOf(raw);
    }
    return this.lists;
  }
  get issues() {
    const raw = String(shared5(ISSUES) ?? "");
    if (raw !== this.issuesRaw) {
      this.issuesRaw = raw;
      this.issueList = issuesOf(raw);
    }
    return this.issueList;
  }
  get replies() {
    const raw = String(shared5(REPLIES) ?? "");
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
  return places.find((p) => p.environmentId === shared6(SIGNAL.homeEnvironment)) ?? places[0];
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
var setPanel = (next, key = panelProject().key) => {
  viewState.panels.setIfChanged(replacePanel(viewState.panels.get(), key, next));
};
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch, () => hasRepository(key)));
};
var FILE_CHILD = "files";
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
var showPanelChanges = (target) => {
  setShared6(SIGNAL.changesTarget, target ? JSON.stringify(target) : "clear");
  showItem("changes");
  if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
    setPanelMode("split");
};
var closePanelItem = (item) => setPanel(closeItem(readPanel(), item));
var closeActivePanelTab = () => {
  const panel = findNode(liveLayout(), RIGHT_PANEL);
  if (!panel || panel.hidden)
    return false;
  closePanelItem(readPanel().active);
  return true;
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
import { machines, shared as shared8, spaces as spaces3 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
var START = SIGNAL.starting;
var VIEW_CHILD = new Map([
  ["project", "project-view"],
  ["space", "space-view"],
  ["hub", "hub-view"],
  ["first", "first-view"]
]);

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
var openFileTreeContextMenu = (input) => {
  const isMac = window3()?.platform === "macos";
  openContextMenu(fileTreeContextItems({ ...input, isMac }), input.relPath);
};
var openFileToolbarContextMenu = (input) => {
  const isMac = window3()?.platform === "macos";
  openContextMenu(fileToolbarContextItems({ ...input, isMac }), input.relPath ?? input.fullPath);
};
var consumeFilesAction = () => {
  const raw = shared10(FILES_ACTION_KEY);
  if (raw !== "files-toggle-md" && raw !== "files-toggle-wrap")
    return null;
  setShared8(FILES_ACTION_KEY, null);
  return raw;
};

// packages/state/src/markdown.ts
var markdownDocument = (text) => {
  const header = /^---[ \t]*\r?\n([\s\S]*?\n)---[ \t]*(?:\r?\n|$)/.exec(text);
  const body = header ? text.slice(header[0].length) : text;
  const title = /^title:[ \t]*(.+)$/im.exec(header?.[1] ?? "")?.[1]?.trim().replace(/^(["'])(.*)\1$/, "$2");
  const heading = /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(body)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim();
  return { body, title: title || heading };
};

// apps/vibest-herdr-app-layout/src/shared/doc-viewer.ts
import { Editor, h_flex as h_flex4, v_flex as v_flex3 } from "gpui-base";
import { div as div5, image as image2 } from "gpui-kit";
import { appHome as appHome2, checking as checking3, exec as exec2, openOverlay as openOverlay4, readTextFile as readTextFile2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/beside.ts
import { h_resizable, resizable_panel } from "gpui-base";
import { div as div4 } from "gpui-kit";
var backButton = (t, id, onBack) => iconButton(t, id, "chevron-left", "Back to the list", onBack).tooltip("Back to the list");
var listToggleButton = (t, id, shown, onToggle) => {
  const label = shown ? "Hide list" : "Show list";
  return iconButton(t, id, shown ? "panel-right-shown" : "panel-right", label, onToggle, { on: shown }).tooltip(label);
};

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
import { h_flex as h_flex3 } from "gpui-base";
import { svg as svg4 } from "gpui-kit";
var fileGlyph = (t, path) => {
  const visual = fileVisual(path);
  if (visual.kind === "file")
    return h_flex3().w(CHROME_ICON).flex_none().items_center().justify_center().child(svg4(icon("file")).size(INLINE_ICON).flex_none().text_color(t.muted));
  const mark = visual.badge === "CFG" ? "≡" : visual.badge ?? "▧";
  return h_flex3().w(CHROME_ICON).flex_none().items_center().justify_center().text_size(META).font_medium().text_color(t[visual.color]).child(mark);
};

// apps/vibest-herdr-app-layout/src/shared/file-editor.ts
import { EditorState, TextView, v_flex as v_flex2 } from "gpui-base";
import { theme } from "herdr";
var markdownView = (id, text, color, size, top = 16) => v_flex2().id(`${id}-scroll`).size_full().min_h(0).overflow_y_scrollbar().px(16).pt(top).pb(16).text_size(size).text_color(color).line_height("22px").child(TextView.markdown(id, text).selectable(true));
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
  const t = theme();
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
      const message = await copyPreview(exec2, file, `${appHome2()}/${cached}`);
      return { ...emptyLoaded(message), imagePath: message === "" ? cached : null };
    } catch {
      return emptyLoaded("Unable to load image preview");
    }
  }
  async readText(file, onFocus) {
    try {
      const text = await readTextFile2(file.path, { on: file.on });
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
    return h_flex4().flex_none().items_center().children(["Preview", "Source"].map((label) => {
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
      return options?.empty ? options.empty() : div5().size_full();
    if (loaded.imagePath !== null) {
      return button(`${idPrefix}-image-${key}`, "Open image").size_full().p(12).flex().items_center().justify_center().cursor_pointer().on_click(() => openOverlay4({
        mod: "vibest-image",
        kind: "dialog",
        width: 0.92,
        height: 0.92,
        props: { image: loaded.imagePath, title: fileName(file.path) }
      })).child(image2(loaded.imagePath).max_w_full().max_h_full());
    }
    if (loaded.markdown !== null && !this.mdSource) {
      return markdownView(`${idPrefix}-${key}`, loaded.markdown, t.foreground, terminalFontSize());
    }
    if (loaded.state !== null) {
      return div5().size_full().on_mouse_down("left", (e, clicked) => {
        options?.onPress?.(e, clicked);
        clicked.stop_propagation();
      }).child(Editor.new(loaded.state).font_family(terminalFont() || "JetBrains Mono").text_size(terminalFontSize()).size_full());
    }
    return div5().size_full().px(PANE_TEXT_X).py(PANE_TEXT_Y).text_size(BODY).text_color(t.dim).child(loaded.message);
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
    const header = h_flex4().flex_none().h(TOOLBAR_HEIGHT).px(PANEL_INSET).gap(INLINE_GAP_TIGHT).items_center().border_b(1).border_color(t.border).when(edge?.kind === "back", (el) => el.child(backButton(t, "library-back", (cx) => edge.kind === "back" && edge.onBack(cx)))).child(h_flex4().flex_1().min_w(0).px(edge?.kind === "back" ? 0 : CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).items_center().tooltip(rel).child(fileGlyph(t, shown.path)).child(div5().min_w(0).truncate().text_size(BODY).font_medium().text_color(t.foreground).child(name)).when(rel !== name, (el) => el.child(div5().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(rel)))).when(isMd, (el) => el.child(this.markdownToggle(t, "library-doc-md", shown, onFocus))).child(iconButton(t, "library-doc-actions", "ellipsis", "File actions", () => openFileToolbarContextMenu({
      fullPath: shown.path,
      relPath: rel,
      on: shown.on,
      isMarkdown: isMd,
      mdSource: this.mdSource,
      hasEditor,
      softWrap: this.softWrap,
      git: false
    })).tooltip("File actions")).when(edge?.kind === "toggle", (el) => el.child(listToggleButton(t, "library-toggle-list", edge.kind === "toggle" && edge.shown, (cx) => edge.kind === "toggle" && edge.onToggle(cx))));
    return v_flex3().id(`library-doc-page-${shown.path}`).size_full().min_h(0).child(header).child(div5().flex_1().min_h(0).size_full().child(this.view(t, "library-doc", { onPress })));
  }
}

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
var searchContents = async (run, cwd, on, query, roots) => {
  const r = await run("sh", ["-c", SEARCH, "search", query, ...roots ?? ["."]], { cwd, on });
  if (!roots && r.stdout === "" && r.stderr !== "")
    throw new Error(r.stderr.trim());
  const found = contentMatches(r.stdout, query);
  if (r.code !== 0 && r.code !== 1 && !found.more)
    throw new Error("Cannot search this folder");
  return found;
};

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

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme as theme2 } from "herdr";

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
var isColor = (value) => value.startsWith("#");
var themeColors = () => {
  const colors = {};
  for (const [key, value] of Object.entries(theme2())) {
    if (isColor(value))
      colors[key] = value;
  }
  for (const key of THEME_COLORS)
    colors[key] ??= colors["foreground"] ?? "#808080";
  if (!isTheme(colors))
    throw new Error("unreachable: every theme color was filled");
  return { ...colors, selected: chosenColor(colors.background, colors.selected, isLight(colors)) };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/breadcrumbs.ts
import { h_flex as h_flex5, Popover, v_flex as v_flex4 } from "gpui-base";
import { div as div7, svg as svg5 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/mods/vibest-files/tree.ts
import { exec as exec3 } from "herdr";
var LIST = 'n=0; for p in "$1"/* "$1"/.[!.]* "$1"/..?*; do [ -e "$p" ] || [ -L "$p" ] || continue; name=${p##*/}; [ "$name" = .git ] && continue; if [ -d "$p" ]; then kind=d; else kind=f; fi; printf "%s\\0%s\\0" "$kind" "$name"; n=$((n+1)); [ "$n" -gt 500 ] && break; done; test -d "$1"';
var directory = async (path, on) => {
  const r = await exec3("sh", ["-c", LIST, "files", path], { on });
  if (r.code !== 0)
    throw new Error(r.stderr || "Cannot list this folder");
  return folderEntries(r.stdout);
};
var gitMarks = async (cwd, on) => {
  const none = { marks: {}, more: 0 };
  const top = await exec3("git", ["rev-parse", "--show-toplevel"], { cwd, on }).catch(() => null);
  if (top?.code !== 0)
    return none;
  const status = await exec3("git", [
    "--no-optional-locks",
    "-c",
    "core.fsmonitor=false",
    "status",
    "--porcelain=v1",
    "-z",
    "--no-renames",
    "--untracked-files=all"
  ], { cwd, on }).catch(() => null);
  return status?.code === 0 ? fileMarks(top.stdout, status.stdout) : none;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/breadcrumbs.ts
class Breadcrumbs {
  menu = null;
  browse(file, trigger, path, cx) {
    const menu = { trigger, path, entries: [], message: "Loading…" };
    this.menu = menu;
    cx.notify();
    cx.spawn(async (task) => {
      try {
        const entries = await directory(path, file.on);
        menu.entries = entries.filter((e) => path !== file.project?.directory || libraryRoots.includes(e.name)).sort((a, b) => Number(b.dir) - Number(a.dir) || a.name.localeCompare(b.name));
        menu.message = menu.entries.length > 0 ? "" : "Empty folder";
      } catch {
        menu.message = "Can't read this folder";
      }
      task.notify();
    });
  }
  list(t, file, menu, root) {
    const { path, trigger } = menu;
    return v_flex4().id("siblings-" + path).w(300).max_h(320).overflow_y_scroll().p(4).rounded(RADIUS).bg(t.popover).shadow_lg().text_size(BODY).when(path !== root, (el) => el.child(button("crumb-up", "Up one folder").gap(6).items_center().h(28).px(8).rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => this.browse(file, trigger, path.slice(0, path.lastIndexOf("/")) || "/", cx)).child(svg5(icon("chevron-left")).size(INLINE_ICON)).child(fileName(path)))).when(menu.message !== "", (el) => el.child(div7().p(8).text_color(t.muted).child(menu.message))).children(menu.entries.map((entry) => {
      const full = (path === "/" ? "" : path) + "/" + entry.name;
      return button("sibling-" + full, entry.name).role("menu_item").h(28).flex_none().gap(8).px(8).items_center().rounded(RADIUS).cursor_pointer().when(full === trigger, (el) => el.bg(t.border)).hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
        if (entry.dir)
          return this.browse(file, trigger, full, cx);
        this.menu = null;
        showPanelFile({ ...file, path: full });
        cx.notify();
      }).child(entry.dir ? svg5(icon("folder")).size(INLINE_ICON).text_color(t.muted) : fileGlyph(t, entry.name)).child(div7().flex_1().min_w(0).truncate().child(entry.name));
    }));
  }
  view(t, file, cwd) {
    const crumbs = breadcrumbMenus(file, cwd);
    const root = crumbs[0]?.directory ?? "/";
    return h_flex5().id("file-breadcrumbs").flex_1().min_w(0).items_center().overflow_x_scroll().children(crumbs.map(({ path, label, directory: parent, isFile }, index) => {
      const menu = this.menu?.trigger === path ? this.menu : null;
      const change = (open, cx) => {
        if (open)
          return this.browse(file, path, parent, cx);
        if (this.menu?.trigger === path)
          this.menu = null;
        cx.notify();
      };
      const trigger = button("crumb-" + index, label).px(INLINE_GAP_TIGHT).py(4).min_w(0).rounded(RADIUS).cursor_pointer().tooltip(path).text_size(isFile ? BODY : META).text_color(isFile ? t.foreground : t.muted).hover((s) => s.bg(t.hover)).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => change(!menu, cx)).child(div7().flex_initial().min_w(0).max_w(isFile ? 176 : 106).truncate().child(label));
      return h_flex5().flex_none().items_center().when(index > 0, (el) => el.child(svg5(icon("chevron-right")).size(INLINE_ICON).text_color(t.muted))).child(Popover.new("crumb-popup-" + index).anchor("top_left").open(menu !== null).on_open_change(change).trigger(trigger).content(menu ? this.list(t, file, menu, root) : div7()));
    }));
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-files/folder.ts
import { exec as exec4, focused as focused2, panes as panes3, spaces as spaces6, watchFolder } from "herdr";

// apps/vibest-herdr-app-layout/src/mods/vibest-files/file-index.ts
var FILES_UNDER = "\\( -name .git -o -name node_modules -o -name dist -o -name build -o -name target -o -name .turbo -o -name .next -o -name .cache \\) -prune -o -type f -print";
var FIND_FILES = `find . ${FILES_UNDER} | sed "s|^\\./||" | head -n 4001`;
var FIND_IN_ROOTS = `for root do [ -e "$root" ] || continue; find "$root" ${FILES_UNDER}; done | head -n 4001`;
var fileIndex = async (run, cwd, on, roots) => {
  if (roots) {
    const found = await run("sh", ["-c", FIND_IN_ROOTS, "files", ...roots], { cwd, on }).catch(() => null);
    return found?.code === 0 ? foundFiles(found.stdout) : { files: [], more: 0 };
  }
  const git = await run("git", [
    "--no-optional-locks",
    "-c",
    "core.fsmonitor=false",
    "ls-files",
    "--cached",
    "--others",
    "--exclude-standard",
    "-z"
  ], { cwd, on }).catch(() => null);
  if (git?.code === 0)
    return trackedFiles(git.stdout);
  const found = await run("sh", ["-c", FIND_FILES, "files"], { cwd, on }).catch(() => null);
  return found?.code === 0 ? foundFiles(found.stdout) : { files: [], more: 0 };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/rows.ts
var DEEPEST = 40;
var CHANGED_LIMIT = 60;
var TREE_ROW_H = 28;
var treeRows = (entries, open) => {
  const rows = [];
  const add = (folder, depth) => {
    if (depth > DEEPEST)
      return;
    for (const { name, dir } of entries.get(folder) ?? []) {
      if (rows.length >= TOTAL)
        return;
      const path = folder ? `${folder}/${name}` : name;
      rows.push({ path, name, dir, depth });
      if (dir && open.has(path))
        add(path, depth + 1);
    }
  };
  add("", 0);
  return rows;
};
var changedMarks = (marks, root) => {
  if (!root)
    return { shown: [], more: 0 };
  const prefix = `${root.replace(/\/+$/, "")}/`;
  return cap(Object.entries(marks).flatMap(([full, mark]) => full.startsWith(prefix) ? [{ full, rel: full.slice(prefix.length), mark }] : []).sort((a, b) => a.rel.localeCompare(b.rel)), CHANGED_LIMIT);
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/folder.ts
var REFRESH_MS = 1e4;
var WATCH_MS = 2000;

class Folder {
  feed = new SharedVibestState;
  where = { key: "", cwd: null, on: null };
  repo = this.where;
  saved = new Map;
  entries = new Map;
  open = new Set;
  pending = new Set;
  marks = {};
  marksMore = 0;
  folderMarks = {};
  changed = { shown: [], more: 0 };
  rows = [];
  allFiles = [];
  allFilesMore = 0;
  allFilesLoaded = false;
  allFilesLoading = false;
  watched = null;
  loading = false;
  limited = false;
  error = null;
  at = 0;
  touched = false;
  changes = 0;
  locate() {
    return treeRoot(visibleFile(readPanel()), () => this.locateRepo());
  }
  file(path) {
    const { on, project } = this.where;
    return project ? { path, on, project } : { path, on };
  }
  standing(path) {
    const shown = visibleFile(readPanel());
    const file = this.file(path);
    return shown && sameFile(shown, file) ? shown : file;
  }
  locateRepo() {
    const place = pagePlace(() => projectGroups2(this.feed.state));
    if (place) {
      const on = place.machine;
      return {
        key: JSON.stringify([place.environmentId, place.directory, on, place.projectId]),
        cwd: on === undefined ? null : place.directory || null,
        on: on ?? null
      };
    }
    const f = focused2();
    const pane = f?.pane ? panes3().find((p) => p.pane === f.pane) : null;
    if (pane?.mod || heldConversation())
      return this.repo;
    const space = spaces6().find((s) => s.active);
    const on = space?.machine ?? null;
    const cwd = pane?.cwd || f?.cwd || space?.folder || null;
    return { key: JSON.stringify([cwd, on, space?.id]), cwd, on };
  }
  index(where) {
    return fileIndex(exec4, where.cwd, where.on, where.project ? libraryRoots : undefined);
  }
  arrange() {
    this.rows = treeRows(this.entries, this.open);
  }
  mark({ marks, more }) {
    this.marks = marks;
    this.marksMore = more;
    this.folderMarks = dirtyFolderMarks(marks, this.where.cwd);
    this.changed = changedMarks(marks, this.where.cwd);
  }
  due() {
    return Date.now() - this.at > (this.touched ? WATCH_MS : REFRESH_MS);
  }
  moved() {
    return this.locate().key !== this.where.key;
  }
  current(where) {
    return this.where === where && this.locate().key === where.key;
  }
  async loadFolder(path, where) {
    const listed = await directory(path ? `${where.cwd}/${path}` : where.cwd, where.on);
    const entries = where.project && !path ? listed.filter((e) => libraryRoots.includes(e.name)) : listed;
    if (!this.current(where) || path && !this.open.has(path))
      return;
    const used = [...this.entries].filter(([p]) => p !== path).reduce((n, [, e]) => n + e.length, 0);
    this.entries.set(path, entries.slice(0, Math.max(0, Math.min(PER_FOLDER, TOTAL - used))).sort((a, b) => Number(b.dir) - Number(a.dir) || a.name.localeCompare(b.name)));
    if (entries.length > PER_FOLDER || used + entries.length > TOTAL)
      this.limited = true;
  }
  watch(where, cx) {
    if (where.on || this.watched === where.cwd)
      return;
    this.watched = where.cwd;
    cx.spawn(async (spawned) => {
      try {
        while (this.where === where) {
          await watchFolder(where.cwd);
          this.touched = true;
          this.changes += 1;
          if (this.current(where) && this.due() && panelShows(FILE_CHILD))
            this.refresh(spawned);
        }
      } catch {
        if (this.where === where)
          this.watched = null;
      }
    });
  }
  refresh(cx) {
    const next = this.locate();
    if (next.key !== this.where.key) {
      if (this.where.key)
        this.saved.set(this.where.key, this.open);
      this.where = next;
      if (!next.project)
        this.repo = next;
      this.entries = new Map;
      this.open = new Set(this.saved.get(next.key));
      this.pending = new Set;
      this.mark({ marks: {}, more: 0 });
      this.arrange();
      this.allFiles = [];
      this.allFilesMore = 0;
      this.allFilesLoaded = false;
      this.allFilesLoading = false;
      this.watched = null;
      this.error = null;
      this.limited = false;
      this.loading = false;
    }
    const where = this.where;
    if (!where.cwd || this.loading)
      return;
    this.at = Date.now();
    this.touched = false;
    this.loading = true;
    this.limited = false;
    const reloadIndex = this.allFilesLoaded;
    cx.spawn(async (spawned) => {
      try {
        for (const path of ["", ...this.open]) {
          if (!this.current(where))
            return;
          await this.loadFolder(path, where);
        }
        const marks = await gitMarks(where.cwd, where.on);
        if (!this.current(where))
          return;
        this.mark(marks);
        if (reloadIndex) {
          const { files, more: filesMore } = await this.index(where);
          if (!this.current(where))
            return;
          this.allFiles = files;
          this.allFilesMore = filesMore;
          this.allFilesLoaded = true;
        }
        this.error = null;
        this.watch(where, spawned);
      } catch {
        if (this.current(where))
          this.error = "Can't read this folder";
      } finally {
        if (this.where === where)
          this.loading = false;
        this.arrange();
        spawned.notify();
      }
    });
  }
  ensureAllFiles(cx) {
    const where = this.where;
    if (!where.cwd || this.allFilesLoaded || this.allFilesLoading)
      return;
    this.allFilesLoading = true;
    cx.spawn(async (spawned) => {
      try {
        const { files, more } = await this.index(where);
        if (!this.current(where))
          return;
        this.allFiles = files;
        this.allFilesMore = more;
        this.allFilesLoaded = true;
      } finally {
        if (this.where === where)
          this.allFilesLoading = false;
        spawned.notify();
      }
    });
  }
  revealFolder(relFolder, cx) {
    const where = this.where;
    if (!where.cwd || !relFolder)
      return;
    const parts = relFolder.split("/").filter(Boolean);
    const missing = [];
    const before = this.open.size;
    for (let i = 1;i <= parts.length; i++) {
      const folder = parts.slice(0, i).join("/");
      this.open.add(folder);
      if (!this.entries.has(folder) && !this.pending.has(folder))
        missing.push(folder);
    }
    if (this.open.size > before)
      this.arrange();
    if (missing.length === 0)
      return;
    for (const folder of missing)
      this.pending.add(folder);
    cx.spawn(async (spawned) => {
      try {
        for (const folder of missing) {
          if (!this.current(where))
            return;
          await this.loadFolder(folder, where);
        }
      } catch {
        if (this.current(where))
          this.error = "Can't read this folder";
      } finally {
        if (this.where === where) {
          for (const folder of missing)
            this.pending.delete(folder);
        }
        this.arrange();
        spawned.notify();
      }
    });
  }
  reveal(filePath, cx) {
    const cwd = this.where.cwd;
    if (!cwd)
      return;
    const root = cwd.length > 1 ? cwd.replace(/\/+$/, "") : cwd;
    if (!filePath.startsWith(`${root}/`))
      return;
    const parts = filePath.slice(root.length + 1).split("/").filter(Boolean);
    if (parts.length < 2)
      return;
    this.revealFolder(parts.slice(0, -1).join("/"), cx);
  }
  collapseAll(cx) {
    for (const folder of this.open)
      this.entries.delete(folder);
    this.open.clear();
    this.arrange();
    cx.notify();
  }
  toggle(path, cx) {
    if (this.open.has(path)) {
      for (const folder of this.open)
        if (folder === path || folder.startsWith(`${path}/`)) {
          this.open.delete(folder);
          this.entries.delete(folder);
        }
    } else {
      this.open.add(path);
      if (!this.entries.has(path) && !this.pending.has(path)) {
        const where = this.where;
        this.pending.add(path);
        cx.spawn(async (spawned) => {
          try {
            await this.loadFolder(path, where);
          } catch {
            if (this.current(where))
              this.error = "Can't read this folder";
          } finally {
            if (this.where === where)
              this.pending.delete(path);
            this.arrange();
            spawned.notify();
          }
        });
      }
    }
    this.arrange();
    cx.notify();
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-files/hit-rows.ts
import { h_flex as h_flex6 } from "gpui-base";
import { div as div8 } from "gpui-kit";
var searchKey = (row) => row.kind === "hit" ? `hit-${row.at}` : `${row.kind}-${row.path}`;
var takesMark = (row) => row.kind !== "path";
var hitRows = (search) => {
  const { found, failed } = search;
  if (failed !== "")
    return { above: failed, rows: [] };
  if (found === null)
    return { above: "Searching files…", rows: [] };
  const { hits, more } = found;
  const rows = [];
  hits.forEach((hit, at) => {
    if (hit.path !== hits[at - 1]?.path)
      rows.push({ kind: "path", path: hit.path });
    rows.push({ kind: "hit", hit, at });
  });
  if (more)
    return {
      above: hits.length === CONTENT_LIMIT ? `First ${CONTENT_LIMIT} matches` : "Some matches aren’t shown",
      rows
    };
  return { above: hits.length === 0 ? "No matching lines" : "", rows };
};
var pathRow = (t, path) => h_flex6().id(`files-hits-${path}`).h(TREE_ROW_H).flex_none().px(ROW_X).gap(INLINE_GAP).items_center().child(fileGlyph(t, path)).child(div8().flex_1().min_w(0).truncate().text_ellipsis_start().child(path));
var hitRow = (t, { path, line, before, match, after }, at) => h_flex6().id(`files-hit-${at}`).accessibility_label(`${path}:${line} ${before}${match}${after}`).h(TREE_ROW_H).flex_none().px(ROW_X).items_center().rounded(RADIUS).cursor_pointer().text_size(BODY).tooltip(before + match + after).child(div8().flex_none().mr(8).text_size(META).text_color(t.muted).child(String(line))).child(div8().min_w(0).truncate().text_ellipsis_start().child(before)).child(div8().flex_none().font_semibold().bg(t.selection).child(match)).child(div8().flex_1().min_w(0).truncate().child(after));

// apps/vibest-herdr-app-layout/src/mods/vibest-files/search.ts
var PAUSE_MS = 150;

class ContentSearch {
  found = null;
  failed = "";
  wanted = "";
  asked = 0;
  job = null;
  running = false;
  find;
  constructor(find) {
    this.find = find;
  }
  want(cx, words, where, changes, roots) {
    const { cwd, on } = where;
    const wanted = words.trim() && cwd ? JSON.stringify([words, where.key]) : "";
    if (wanted === this.wanted && (this.job !== null || changes === this.asked))
      return;
    if (wanted !== this.wanted) {
      this.found = null;
      this.failed = "";
    }
    this.wanted = wanted;
    this.asked = changes;
    this.job = wanted === "" || cwd === null ? null : { cwd, on, words, roots };
    if (this.job === null || this.running)
      return;
    this.running = true;
    cx.spawn((spawned) => this.run(spawned));
  }
  async run(cx) {
    while (this.job !== null) {
      const job = this.job;
      await cx.sleep(PAUSE_MS);
      if (this.job !== job)
        continue;
      let found = null;
      let failed = "";
      try {
        found = await this.find(job.cwd, job.on, job.words, job.roots);
      } catch (error) {
        failed = error instanceof Error && error.message ? error.message : "Cannot search this folder";
      }
      if (this.job !== job)
        continue;
      this.found = found;
      this.failed = failed;
      this.job = null;
      cx.notify();
    }
    this.running = false;
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-files/index.ts
var TOOLBAR_H = 36;
var TREE_INDENT = 16;
var FILTER_LIMIT = 80;
var dirOf = (relPath) => {
  const slash = relPath.lastIndexOf("/");
  return slash > 0 ? relPath.slice(0, slash) : "";
};
var markColor = (t, mark) => mark === "A" ? t.done : mark === "D" || mark === "U" ? t.ansi1 : t.muted;
var tool = (t, id, name, label, click, on = false) => iconButton(t, id, name, label, click, { on }).tooltip(label);

class Files extends View {
  folder;
  handle;
  tree;
  results;
  filterInput;
  inputFocused = false;
  filter = "";
  searching = false;
  contents = false;
  search;
  goTo = null;
  crumbs = new Breadcrumbs;
  doc = new DocViewer;
  init(_props, cx) {
    this.folder = new Folder;
    this.handle = cx.focus_handle();
    this.tree = new RowList(cx.focus_handle(), (row) => row.path);
    this.results = new RowList(cx.focus_handle(), searchKey, takesMark);
    this.inputFocused = false;
    this.filter = "";
    this.contents = false;
    this.search = new ContentSearch((cwd, on, words, roots) => searchContents(exec5, cwd, on, words, roots));
    this.goTo = null;
    this.doc = new DocViewer;
    this.filterInput = this.input("");
    if (checking4())
      return;
    cx.spawn(async () => {
      for (;; ) {
        if (await nextCommand() === "focus") {
          this.handle.focus();
          setPanelFocus("files", true);
        }
      }
    });
    cx.timer.every(REFRESH_MS, (ticked) => {
      if (panelShows(FILE_CHILD))
        this.folder.refresh(ticked);
    });
  }
  input(value) {
    const input = InputState.new({ placeholder: this.contents ? "Find text…" : "Filter files…", value });
    input.on("focus", (_e, focused) => {
      this.inputFocused = true;
      setPanelFocus("files", true);
      focused.notify();
    });
    input.on("blur", (_e, blurred) => {
      this.inputFocused = false;
      setPanelFocus("files", this.listFocused() || this.doc.editorFocused);
      blurred.notify();
    });
    input.on("change", (_e, changed) => {
      this.filter = input.value();
      this.results.restart();
      changed.notify();
    });
    input.on("submit", (_e, submitted) => {
      const { row } = this.results;
      if (row && this.filter.trim() !== "")
        this.openRow(row, submitted, false, readPanel().filesTreeOpen);
    });
    return input;
  }
  searchIn(contents) {
    const used = this.filterInput;
    this.contents = contents;
    this.results.restart();
    this.filterInput = this.input(used.value());
    this.filterInput.focus();
    used.release();
  }
  close() {
    this.inputFocused = false;
    setPanelFocus("files", false);
    this.doc.close();
    this.filterInput.release();
    this.handle.release();
    this.tree.close();
    this.results.close();
  }
  listFocused() {
    return this.handle.is_focused() || this.tree.focused || this.results.focused;
  }
  onEditorFocus = (focused) => {
    setPanelFocus("files", focused || this.listFocused() || this.inputFocused);
  };
  setTreeOpen(open, cx) {
    updatePanel({ filesTreeOpen: open });
    cx.notify();
  }
  openHit(hit, cx, keep, keepsField) {
    const file = this.folder.standing(this.fullPath(hit.path));
    this.goTo = { ...hit, path: file.path, keepsField };
    if (isMarkdown(file.path) && !this.doc.mdSource)
      this.doc.toggleMarkdown(file, cx, this.onEditorFocus);
    this.showLine();
    showPanelFile(file, keep);
    cx.notify();
  }
  openRow(row, cx, keep = false, keepsField = false) {
    if (row.kind === "hit")
      this.openHit(row.hit, cx, keep, keepsField);
    else
      showPanelFile(this.folder.file(this.fullPath(row.path)), keep);
  }
  onSearchKey(e, cx) {
    if (e.key === "escape") {
      cx.stop_propagation();
      this.filterInput.set_value("");
      this.filter = "";
      this.results.restart();
      cx.notify();
    } else if (e.key === "up" || e.key === "down") {
      this.results.onKeyDown(e, (row, at) => this.openRow(row, at), cx);
    }
  }
  showLine() {
    const { file, loaded } = this.doc.page;
    const { state, rawText } = loaded;
    if (!this.goTo || file?.path !== this.goTo.path || state === null || rawText === null)
      return;
    state.set_selected_range(hitRange(rawText, this.goTo));
    if (!this.goTo.keepsField)
      state.focus();
    this.goTo = null;
  }
  choices(t) {
    return h_flex7().px(8).pb(4).gap(2).flex_none().items_center().children(["Names", "Contents"].map((label) => {
      const active = this.contents === (label === "Contents");
      return button("files-search-" + label, label).selected(active).h(26).px(8).rounded_full().items_center().text_size(BODY).font_medium().cursor_pointer().when(active, (el) => el.bg(t.border)).when(!active, (el) => el.text_color(t.muted).hover((s) => s.bg(t.hover))).on_click((_e, cx) => {
        if (!active)
          this.searchIn(label === "Contents");
        else
          this.filterInput.focus();
        cx.notify();
      }).child(label);
    }));
  }
  toolbar(file, treeVisible, t) {
    const folder = this.folder;
    const { loaded } = this.doc.page;
    const isMd = file !== null && isMarkdown(file.path) && loaded.rawText !== null;
    const hasEditor = loaded.state !== null && (!isMd || this.doc.mdSource);
    const machine = file ? file.on : folder.where.on;
    const git = hasRepositories(panelProject().member);
    return h_flex7().id("files-toolbar").h(TOOLBAR_H).w_full().flex_none().pl(16).pr(8).gap(4).items_center().bg(t.background).map((el) => panelDivider(t, el)).child(file ? this.crumbs.view(t, file, folder.where.cwd) : h_flex7().flex_1().min_w(0).gap(INLINE_GAP).items_center().child(svg6(icon("folder")).size(CHROME_ICON).text_color(t.muted))).when(machine !== null, (el) => el.child(div9().max_w(80).truncate().text_size(META).text_color(t.muted).child(machine ?? ""))).when(isMd && file !== null, (el) => el.child(this.doc.markdownToggle(t, "files-md", file, this.onEditorFocus))).when(file !== null || git && folder.changed.shown.length === 0, (el) => el.child(file ? tool(t, "files-more-actions", "ellipsis", "File actions", () => openFileToolbarContextMenu({
      fullPath: file.path,
      relPath: relativeFilePath(file, folder.where.cwd),
      on: file.on,
      isMarkdown: isMd,
      mdSource: this.doc.mdSource,
      hasEditor,
      softWrap: this.doc.softWrap,
      git
    })) : tool(t, "files-show-changes", "git-compare", "Show changes", () => showPanelChanges()))).child(tool(t, "files-search", "search", "Search files", (cx) => {
      this.setTreeOpen(true, cx);
      this.searching = true;
      this.filterInput.focus();
    })).when(file !== null, (el) => el.child(tool(t, "files-toggle-tree", "panel-right", treeVisible ? "Hide files" : "Show files", (cx) => this.setTreeOpen(!treeVisible, cx), treeVisible)));
  }
  isShown({ path, dir }, shown) {
    return !dir && shown?.path === this.fullPath(path) && shown.on === this.folder.where.on;
  }
  row(t, row, shown) {
    const { path, name, dir, depth } = row;
    const { folder } = this;
    const mark = folder.marks[this.fullPath(path)];
    const dirMark = dir ? folder.folderMarks[path] : undefined;
    const muted = !this.isShown(row, shown) && isMutedTreeEntry(name);
    return h_flex7().id(`file-${path}`).accessibility_label(path).w_full().h(TREE_ROW_H).flex_none().pl(8 + depth * TREE_INDENT).pr(ROW_X).gap(8).items_center().rounded(RADIUS).cursor_pointer().text_color(muted ? t.muted : t.foreground).child(dir ? iconPlace(svg6(icon(folder.open.has(path) ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none().text_color(muted ? t.dim : t.muted)) : fileGlyph(t, name)).child(div9().flex_1().min_w(0).truncate().child(name)).when(Boolean(mark), (el) => el.child(div9().flex_none().text_size(META).font_medium().text_color(markColor(t, mark ?? "")).child(mark ?? ""))).when(!mark && Boolean(dirMark), (el) => el.child(div9().size(6).flex_none().rounded_full().bg(markColor(t, dirMark ?? ""))));
  }
  fullPath(path) {
    return `${(this.folder.where.cwd ?? "").replace(/\/+$/, "")}/${path}`;
  }
  foundNames() {
    const folder = this.folder;
    const { shown: matches, more } = cap(filterRepoFiles(folder.allFiles, this.filter, FILTER_LIMIT + 1), FILTER_LIMIT);
    const below = [
      ...more > 0 ? [`Showing the first ${FILTER_LIMIT} matches; type more to narrow them`] : [],
      ...folder.allFilesMore > 0 ? [`Search covers the first ${REPO_FILES_LIMIT.toLocaleString("en-US")} files of this folder`] : []
    ];
    if (folder.allFilesLoading && folder.allFiles.length === 0)
      return { above: "Indexing files…", rows: [], below: [] };
    return {
      above: matches.length === 0 ? "No matching files" : "",
      rows: matches.map((path) => ({ kind: "file", path })),
      below
    };
  }
  fileRow(t, relPath) {
    const full = this.fullPath(relPath);
    const parent = dirOf(relPath);
    const mark = this.folder.marks[full];
    return h_flex7().id(`filter-${relPath}`).accessibility_label(relPath).h(TREE_ROW_H).flex_none().px(ROW_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().tooltip(relPath).child(fileGlyph(t, relPath)).child(div9().flex_none().child(fileName(relPath))).when(parent !== "", (el) => el.child(div9().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(parent))).when(parent === "", (el) => el.child(div9().flex_1().min_w(0))).when(Boolean(mark), (el) => el.child(div9().flex_none().text_size(META).font_medium().text_color(markColor(t, mark ?? "")).child(mark ?? "")));
  }
  resultRow(t, row) {
    if (row.kind === "hit")
      return hitRow(t, row.hit, row.at);
    return row.kind === "path" ? pathRow(t, row.path) : this.fileRow(t, row.path);
  }
  found(t, shown) {
    const { above, rows, below = [] } = this.contents ? hitRows(this.search) : this.foundNames();
    if (rows.length === 0)
      this.results.restart();
    const note = (text) => readable(`files-search-note-${text}`, text).px(ROW_X).py(ROW_Y).text_size(BODY).text_color(t.muted);
    return v_flex5().flex_1().min_h(0).p(INLINE_GAP).when(above !== "", (el) => el.child(note(above))).when(rows.length > 0, (el) => el.child(this.results.view(t, {
      id: "files-found",
      label: "Search results",
      rows,
      height: TREE_ROW_H,
      marked: true,
      draw: (row) => this.resultRow(t, row),
      isOpen: (row) => row.kind === "file" && this.isShown({ path: row.path, dir: false }, shown),
      activate: (row, cx, doubleClick) => this.openRow(row, cx, doubleClick),
      menu: (row) => {
        if (row.kind === "file")
          openFileTreeContextMenu({
            file: this.folder.file(this.fullPath(row.path)),
            relPath: row.path,
            isDir: false
          });
      }
    }))).children(below.map(note));
  }
  treePanel(t, file) {
    const folder = this.folder;
    const filtering = this.filter.trim() !== "" && folder.where.cwd !== null;
    const empty = folder.error || (folder.loading ? "Loading files…" : folder.where.cwd ? "No files" : "No folder");
    return v_flex5().size_full().min_h(0).child(h_flex7().px(8).h(36).gap(4).flex_none().items_center().when(!this.searching, (el) => el.child(div9().flex_1().min_w(0).truncate().text_size(META).font_medium().text_color(t.muted).pl(8).child("workspace"))).when(this.searching, (el) => el.child(h_flex7().flex_1().min_w(0).h(28).pl(6).items_center().rounded(RADIUS).bg(t.hover).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_key_down((e, cx) => this.onSearchKey(e, cx)).child(Input.new(this.filterInput).accessibility_label("Search files").flex_1().min_w(0).h_full().text_size(BODY).text_color(t.foreground)).child(tool(t, "files-filter-clear", "x", "Close search", (cx) => {
      this.filterInput.set_value("");
      this.filter = "";
      this.searching = false;
      if (this.contents)
        this.searchIn(false);
      cx.notify();
    })))).when(!filtering && folder.open.size > 0, (el) => el.child(tool(t, "files-collapse-all", "minus", "Collapse all folders", (cx) => folder.collapseAll(cx)))).child(tool(t, "files-refresh", "refresh-cw", "Refresh files", (cx) => {
      folder.changes += 1;
      folder.refresh(cx);
      cx.notify();
    }))).when(this.searching, (el) => el.child(this.choices(t))).when(filtering, (el) => el.child(this.found(t, file))).when(!filtering && (folder.error !== null || folder.rows.length === 0), (el) => el.child(readable("files-empty", empty).px(PANE_TEXT_X).py(PANE_TEXT_Y).text_size(BODY).text_color(t.dim))).when(!filtering && folder.rows.length > 0, (el) => el.child(v_flex5().flex_1().min_h(0).p(INLINE_GAP).child(this.tree.view(t, {
      id: "files-tree",
      label: "Files",
      rows: folder.rows,
      height: TREE_ROW_H,
      draw: (row) => this.row(t, row, file),
      isOpen: (row) => this.isShown(row, file),
      activate: ({ path, dir }, cx, doubleClick) => dir ? folder.toggle(path, cx) : showPanelFile(folder.file(this.fullPath(path)), doubleClick),
      menu: ({ path, dir }) => openFileTreeContextMenu({ file: folder.file(this.fullPath(path)), relPath: path, isDir: dir })
    })))).when(!filtering && folder.limited, (el) => el.child(div9().flex_none().px(PANE_TEXT_X).py(ROW_Y).text_size(BODY).text_color(t.muted).child(`File list limited to ${PER_FOLDER} entries per folder and ${TOTAL.toLocaleString("en-US")} total`)));
  }
  emptyViewer(t) {
    const folder = this.folder;
    const { shown: changed, more } = folder.changed;
    const total = changed.length + more;
    const counted = folder.marksMore > 0 ? `${total}+` : `${total}`;
    if (changed.length > 0) {
      return v_flex5().id("files-empty-changed").size_full().min_h(0).overflow_y_scrollbar().p(INLINE_GAP).gap(INLINE_GAP).child(h_flex7().items_center().justify_between().gap(8).child(h_flex7().gap(INLINE_GAP).items_center().child(svg6(icon("git-compare")).size(CHROME_ICON).flex_none().text_color(t.muted)).child(div9().font_medium().text_size(BODY).text_color(t.foreground).child(`Uncommitted changes (${counted})`))).child(button("files-empty-open-changes", "Open diff").text_size(BODY).font_medium().text_color(t.accent ?? t.ansi4).hover((s) => s.text_color(t.foreground)).cursor_pointer().on_click(() => showPanelChanges()).child("Open diff →"))).child(v_flex5().children(changed.map((item) => {
        const parent = dirOf(item.rel);
        return button(`changed-${item.rel}`, "Open changed file", item.rel).h(TREE_ROW_H).px(8).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click(() => showPanelFile(folder.file(item.full))).child(fileGlyph(t, item.rel)).child(div9().min_w(0).truncate().text_color(t.foreground).child(fileName(item.rel))).when(parent !== "", (el) => el.child(div9().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(parent))).when(parent === "", (el) => el.child(div9().flex_1().min_w(0))).child(div9().flex_none().text_size(META).font_medium().text_color(markColor(t, item.mark)).child(item.mark));
      }))).when(more > 0 || folder.marksMore > 0, (el) => el.child(div9().px(8).text_size(META).text_color(t.muted).child(`Showing ${changed.length} of ${counted}; Open diff shows them all`)));
    }
    return v_flex5().size_full().gap(8).items_center().justify_center().px(20).text_color(t.muted).child(div9().font_semibold().text_size(TITLE).text_color(t.foreground).child("No file open")).child(readable("file-hint", "Pick or filter a file on the right").text_size(BODY));
  }
  render(cx) {
    const folder = this.folder;
    if (!checking4() && panelShows(FILE_CHILD)) {
      if (folder.moved() || folder.due())
        folder.refresh(cx);
      if (!this.contents && this.filter.trim() !== "")
        folder.ensureAllFiles(cx);
      this.search.want(cx, this.contents ? this.filter : "", folder.where, folder.changes, folder.where.project ? libraryRoots : undefined);
    }
    const t = themeColors();
    const panel = readPanel();
    const file = visibleFile(panel);
    this.doc.follow(file, cx, {
      actionActive: panelOpen(FILE_CHILD),
      onFocus: this.onEditorFocus,
      onOpen: (next) => {
        this.crumbs.menu = null;
        if (next)
          this.folder.reveal(next.path, cx);
      },
      onTurn: () => this.showLine()
    });
    if (!checking4())
      setPanelFocus("files", this.listFocused() || this.inputFocused || this.doc.editorFocused);
    const treeVisible = panel.filesTreeOpen || file === null;
    const viewer = this.doc.view(t, "file", { empty: () => this.emptyViewer(t) });
    return v_flex5().id("files").size_full().min_h(0).overflow_hidden().text_color(t.foreground).text_size(BODY).track_focus(this.handle).on_mouse_down("left", (_e, clicked) => {
      this.handle.focus();
      setPanelFocus("files", true);
      clicked.notify();
    }).on_key_down((e, keyed) => {
      if (e.keystroke !== "cmd-w")
        return;
      keyed.stop_propagation();
      if (closeActivePanelTab()) {
        markPanelClosedNow();
        this.handle.focus();
        keyed.notify();
      }
    }).child(this.toolbar(this.doc.page.file, treeVisible, t)).when(treeVisible, (el) => el.child(h_resizable2("vibest-files-body").flex_1().min_h(0).child(resizable_panel2().child(viewer)).child(resizable_panel2().size(211).size_range(176, 420).child(this.treePanel(t, file))))).when(!treeVisible, (el) => el.child(div9().flex_1().min_h(0).size_full().child(viewer)));
  }
}
export {
  Files as default
};
