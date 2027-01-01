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

// packages/state/src/harness-list.ts
var reachable = (state, environmentId) => environmentId === state.localEnvironmentId || state.environments.some((m) => m.environmentId === environmentId && m.status === "connected");
var harnessView = (state, lists, environmentId) => {
  const list = lists.find((each) => each.environmentId === environmentId);
  if (list !== undefined)
    return { harnesses: list.harnesses, loading: false, failed: false };
  const failed = cannotWatch(state.note) || !reachable(state, environmentId);
  return { harnesses: [], loading: !failed, failed };
};
var PROBLEMS = {
  available: "",
  missing: "Not installed",
  outdated: "Needs an update",
  setup: "Needs setup",
  plugin: "Plugin isn't working"
};
var harnessProblem = (availability) => PROBLEMS[availability];
var FIXES = { outdated: "Update", setup: "Set up" };
var harnessFixLabel = (harness) => harness.fix === undefined ? undefined : FIXES[harness.availability];

// packages/state/src/start.ts
var usable = (harness) => harnessProblem(harness.availability) === "";
var chosenHarness = (harnesses, picked) => harnesses.find((h) => h.id === picked && usable(h)) ?? harnesses.find(usable) ?? null;
var shortPath = (directory, home) => home !== "" && (directory === home || directory.startsWith(`${home}/`)) ? `~${directory.slice(home.length)}` : directory;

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

// apps/vibest-herdr-app-layout/src/mods/vibest-first-start/index.ts
import { View } from "gpui-kit";
import { checking as checking3, closeOverlay, exec, pickFolder, props, run as run4 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/first-start-now.ts
import { machines, shared as shared5, spaces as spaces3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/first-start.ts
var vibestIs = ({ note, installed }) => {
  if (note === "")
    return "ready";
  if (note === LAYOUT_TOO_OLD)
    return "layout-old";
  if (note === VIBEST_TOO_OLD)
    return "vibest-old";
  if (note !== NOT_CONNECTED)
    return "waiting";
  return installed === null ? "looking" : installed ? "stopped" : "missing";
};
var pageFor = (vibest, { middle, projects, asked }) => {
  if (asked && vibest !== "ready")
    return vibest;
  if (middle === "terminal")
    return null;
  if (middle === "loading")
    return "waiting";
  if (vibest === "ready")
    return middle === "page" ? null : projects === 0 ? "folder" : "last-project";
  return vibest === "waiting" && middle === "page" ? null : vibest;
};
var popupFor = (vibest, { talked, usedBefore }) => {
  if (vibest === "ready")
    return talked === false;
  return (vibest === "looking" || vibest === "stopped" || vibest === "missing") && !usedBefore;
};
var firstStart = (facts) => {
  const vibest = vibestIs(facts);
  const underHub = facts.hub && !(facts.asked && vibest !== "ready");
  return { vibest, popup: popupFor(vibest, facts), page: underHub ? null : pageFor(vibest, facts) };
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
import { checking, panes, shared as shared4, spaces as spaces2 } from "herdr";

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
var withOptionalName = (entry, name) => {
  const clean = name?.trim() ?? "";
  return clean === "" ? entry : { ...entry, name: clean };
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
var readProjectTabs = () => viewState.projectTabs.get();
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
var linkIssue = async ({ issueId, projectId, environmentId }, session) => {
  await call("issue.update", { params: { issueId }, payload: { addSessions: [session] }, projectId, environmentId });
};
var addProject = async (directory, environmentId) => (await call("project.add", {
  payload: { directory },
  ...environmentId !== undefined && { environmentId }
}))?.projectId ?? null;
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

// apps/vibest-herdr-app-layout/src/shared/first-start-now.ts
var inTheMiddle = () => {
  if (projectPageKey() !== null)
    return "page";
  if (spaces3().some((space) => space.active))
    return "terminal";
  return machines().some((machine) => machine.name === null && machine.layout === "loading") ? "loading" : "nothing";
};
var firstStartNow = ({ note, projects }, middle, known = {}) => firstStart({
  note,
  installed: known.installed ?? null,
  talked: known.talked ?? null,
  usedBefore: viewState.recentProjects.get().length > 0,
  projects: projects.length,
  middle,
  hub: hubPage() !== null,
  asked: Boolean(shared5(SIGNAL.startAsked))
});
var lastUsedProject = (groups) => {
  const recent = viewState.recentProjects.get();
  return recent.map((key) => groups.find((group) => group.key === key)).find((group) => group !== undefined) ?? groups[0];
};

// apps/vibest-herdr-app-layout/src/shared/harness-fix.ts
import { hc, notify, openOverlay, run } from "herdr";
var fixCommand = (harness) => harness.fix.join(" ");
var runFix = (harness) => {
  run("tab.new", { name: fixCommand(harness), argv: [...harness.fix] });
};
var runFixAbovePopup = async (harness) => {
  try {
    const started = await hc(["run", "--bg", "--rm", "--no-parent", "--no-notify", "--json", "--", ...harness.fix]);
    if (started.code !== 0)
      throw new Error(started.stderr);
    const { address: terminal } = JSON.parse(started.stdout);
    openOverlay({
      kind: "dialog",
      modal: true,
      width: 640,
      height: 360,
      layout: {
        type: "column",
        children: [
          {
            type: "block",
            size: { px: 40 },
            content: { mod: "vibest-first-start", props: { terminalTitle: fixCommand(harness) } }
          },
          { type: "block", content: { terminal } }
        ]
      }
    });
  } catch {
    notify({ title: "Couldn't open a terminal", level: "error" });
  }
};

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

// apps/vibest-herdr-app-layout/src/shared/harness-visual.ts
var HARNESS_INDEX = new Map;
for (const id of HARNESSES2) {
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

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import {
  checking as checking2,
  hc as hc2,
  notify as notify2,
  openOverlay as openOverlay3,
  panes as panes2,
  run as run3,
  setShared as setShared7,
  shared as shared9,
  spaces as spaces4
} from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay as openOverlay2, setShared as setShared4, shared as shared6 } from "herdr";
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
import { run as run2, setShared as setShared6, shared as shared8, window as window2 } from "herdr";
var hasRepository = (key, member) => hasRepositories(member ?? panelProject().groups.flatMap((group) => group.members).find((each) => memberKeyOf(each) === key) ?? null);
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch, () => hasRepository(key)));
};

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_FONT = "JetBrains Mono";
var terminalFont = () => String(settings().font ?? "");
var monoFont = () => terminalFont() || HERDR_TERMINAL_FONT;
var TITLE = 16;
var BODY = 14;
var META = 12;
var BODY_LINE = "20px";
var META_LINE = "16px";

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
var CARD_RADIUS = 10;
var CLEAR = "#00000000";
var CARD_INSET_X = 8;
var BUTTON_SM_PAD_X = 10;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var BUTTON_SM_HEIGHT = 28;
var BUTTON_HEIGHT = 32;
var BUTTON_ICON_SM = 28;
var DIALOG_PAD = 24;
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
var raisedSurface = (t, el) => el.rounded(CARD_RADIUS).border(1).border_color(t.border).bg(t.surface);

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var RECENT_KEEP = 8;
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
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
  run3("layout.select", { stack: MAIN, child: request ? "start" : "terminals" });
};
var launchTop = async (request, payload) => {
  const place = startPlace(request);
  if (!place)
    return null;
  const attempt = Math.random();
  setStart({ ...request, fresh: true, launched: null, attempt });
  const launched = await launch(place.projectId, payload, place.environmentId);
  const current = startRequest();
  if (launched !== null && current?.attempt === attempt && current.key === request.key && current.environmentId === launched.environmentId)
    setStart({ ...current, launched, attempt: undefined });
  return launched;
};
var startTop = async (request, chosen, prompt, issue) => {
  const launched = await launchTop(request, {
    ...chosen,
    runtime: "hc",
    focus: false,
    harnessSession: "new",
    ...prompt !== "" && { prompt }
  });
  if (launched !== null && issue) {
    linkIssue(issue, launched).catch(() => notify2({ title: "Couldn't link the session to its issue", level: "error" }));
  }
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

// apps/vibest-herdr-app-layout/src/mods/vibest-first-start/start.ts
var offeredHarnesses = (harnesses) => {
  const found = harnesses.filter((harness) => harness.availability !== "missing");
  return found.length === 0 ? { noneInstalled: harnesses.length > 0, rows: harnesses } : { noneInstalled: false, rows: found };
};
var nothingLeftToSay = ({ sessions }, starting) => !starting && sessions.length > 0;
var projectFirst = (groups, environmentId, projectId) => {
  for (const group of groups) {
    const member = group.members.find((m) => m.environmentId === environmentId && m.project.project.projectId === projectId);
    if (member)
      return { ...group, members: [member, ...group.members.filter((m) => m !== member)] };
  }
  return;
};
var APPEAR_MS = 30000;

class Awaited {
  after;
  waiting = null;
  constructor(after) {
    this.after = after;
  }
  wait(find) {
    const listed = find();
    if (listed !== undefined)
      return Promise.resolve(listed);
    return new Promise((found, fail) => {
      const waiting = { find, found, fail };
      this.waiting = waiting;
      this.after(APPEAR_MS, () => {
        if (this.waiting === waiting)
          this.fail();
      });
    });
  }
  follow(connected) {
    if (this.waiting === null)
      return;
    if (!connected)
      return this.fail();
    const value = this.waiting.find();
    if (value === undefined)
      return;
    this.waiting.found(value);
    this.waiting = null;
  }
  fail() {
    this.waiting?.fail(new Error("the project did not appear"));
    this.waiting = null;
  }
}
var startFirst = async (folder, harness, host) => {
  const projectId = folder.projectId ?? await host.addProject(folder.directory);
  if (projectId === null)
    throw new Error("vibestd added no project");
  await host.open(await host.listed(projectId), harness);
};

// apps/vibest-herdr-app-layout/src/shared/vibest-shell.ts
var UPGRADE_COMMAND = "vibest upgrade";
var LOGIN_SHELL = [
  'log=$(mktemp "${TMPDIR:-/tmp}/vibest-layout.XXXXXX") || exit 1',
  `trap 'rm -f "$log"' EXIT`,
  'if [ -n "$1" ]; then export VIBEST_HOME="$1"; fi',
  'PATH="$PATH:$HOME/.local/bin" "${SHELL:-/bin/sh}" -l -i -c "$2" </dev/null >/dev/null 2>"$log"',
  "code=$?",
  'cat "$log" >&2',
  'exit "$code"'
].join(`
`);
var vibestShellArgv = (line, vibestHomeDir = "") => [
  "/bin/sh",
  ["-c", LOGIN_SHELL, "vibest-shell", vibestHomeDir, line]
];

// apps/vibest-herdr-app-layout/src/mods/vibest-first-start/vibest-program.ts
var LOOK_AGAIN_MS = 3000;
var START_TIMEOUT_MS = 60000;
var ANSWER_MS = 15000;

class VibestProgram {
  run;
  homeDir;
  installed = null;
  starting = false;
  failed = false;
  looking = false;
  views = new Set;
  constructor(run, homeDir = async () => "") {
    this.run = run;
    this.homeDir = homeDir;
  }
  join(view) {
    this.views.add(view);
  }
  leave(view) {
    this.views.delete(view);
  }
  follow(note, view) {
    if (note === "") {
      this.installed = null;
      this.starting = false;
      this.failed = false;
    }
    if (note !== NOT_CONNECTED || this.installed === true || this.looking)
      return;
    this.looking = true;
    view.spawn(async (after) => {
      const [command, args] = vibestShellArgv("command -v vibest", await this.homeDir().catch(() => ""));
      const found = await this.run(command, args).catch(() => null);
      this.installed = found?.code === 0;
      if (this.installed)
        this.looking = false;
      else
        after(LOOK_AGAIN_MS, () => {
          this.looking = false;
          this.changed();
        });
      this.changed();
    });
  }
  start(view) {
    if (this.starting)
      return;
    this.starting = true;
    this.failed = false;
    this.changed();
    view.spawn(async (after) => {
      const [command, args] = vibestShellArgv("exec vibest server start", await this.homeDir().catch(() => ""));
      const started = await this.run(command, args, { timeout: START_TIMEOUT_MS }).catch(() => null);
      if (started?.code === 0)
        after(ANSWER_MS, () => this.giveUp());
      else
        this.giveUp();
    });
  }
  giveUp() {
    if (!this.starting)
      return;
    this.starting = false;
    this.failed = true;
    this.changed();
  }
  changed() {
    for (const view of this.views)
      view.notify();
  }
}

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

// apps/vibest-herdr-app-layout/src/mods/vibest-first-start/view.ts
import { h_flex as h_flex6, v_flex as v_flex4 } from "gpui-base";
import { div as div8, svg as svg4 } from "gpui-kit";
import { home as home2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex3, v_flex } from "gpui-base";
import { div as div3, svg as svg3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { h_flex as h_flex2 } from "gpui-base";
import { svg as svg2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div as div2, image, svg } from "gpui-kit";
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
var icon = (name) => `mods/vibest-sidebar/${name}.svg`;
var HARNESS_SLOT = 20;
var harnessRowIcon = (id, enabled, picture) => h_flex2().w(HARNESS_SLOT).flex_none().items_center().justify_center().child(thingTile(id, TILE_SM, picture).when(!enabled, (el) => el.opacity(0.45)));
var makeIconButton = (t, id, name, label, action, size, radius, glyph, on) => button(id, label).size(size).flex_none().flex().items_center().justify_center().rounded(radius).when(on, (el) => el.bg(pressedColor(t))).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(glyph));
var iconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_SM, CARD_RADIUS, CHROME_ICON, on);

// apps/vibest-herdr-app-layout/src/shared/card.ts
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).items_center().justify_center().rounded(CARD_RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(BODY).line_height(BODY_LINE).font_medium().text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.hover))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/dialog-footer.ts
import { h_flex as h_flex4 } from "gpui-base";
import { div as div4 } from "gpui-kit";
var dialogFooter = (t, { leading = [], trailing }) => h_flex4().flex_none().w_full().px(DIALOG_FOOTER_PAD_X).py(DIALOG_FOOTER_PAD_Y).gap(DIALOG_FOOTER_GAP).items_center().border_t(1).border_color(t.border).bg(dialogFooterBg(t)).rounded_b(DIALOG_FOOTER_RADIUS).when(leading.length === 0, (el) => el.justify_end().children(trailing)).when(leading.length > 0, (el) => el.children(leading).child(div4().flex_1().min_w(0)).children(trailing));
var dialogButton = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(BUTTON_HEIGHT).px(12).gap(INLINE_GAP).items_center().justify_center().rounded(CARD_RADIUS).flex_none().text_size(BODY).line_height(BODY_LINE).font_medium().when(primary, (el) => el.bg(t.solid).text_color(t.solid_foreground)).when(!primary, (el) => el.text_color(t.muted)).when(disabled, (el) => el.opacity(DISABLED_OPACITY)).when(!disabled, (el) => el.cursor_pointer().when(primary, (s) => s.hover((h) => h.opacity(0.9))).when(!primary, (s) => s.hover((h) => h.bg(t.hover).text_color(t.foreground))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex5 } from "gpui-base";
import { div as div5, image as image2 } from "gpui-kit";
var SIDEBAR_TILE = 18;
var TILE = SIDEBAR_TILE;
var LETTERS = 0.46;
var BADGE = 10;
var badged = (size, body, badge, ring, name) => div5().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div5().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));
var appTile = (mark, picture, badge, ring, name, size = TILE) => badged(size, picture === null ? tile(size, mark.color, div5().text_size(size * LETTERS).font_semibold().text_color("#ffffff").child(mark.text)) : tile(size, "#ffffff", image2(picture).size(size - 2).rounded(tileRadius(size) - 1)), badge, ring, name);

// apps/vibest-herdr-app-layout/src/shared/menu.ts
import { Popover, v_flex as v_flex2 } from "gpui-base";
import { div as div6 } from "gpui-kit";
var HINT_MAX = 128;
var menuLabel = (text) => div6().flex_1().min_w(0).truncate().child(text);
var menuHint = (t, text) => div6().flex_none().max_w(HINT_MAX).truncate().text_size(META).text_color(t.muted).child(text);

// apps/vibest-herdr-app-layout/src/shared/no-agent-notice.ts
import { TextView, v_flex as v_flex3 } from "gpui-base";
import { div as div7 } from "gpui-kit";
import { window as window3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/no-agent.ts
var NO_AGENT_INSTALL_LINKS = "Install [Claude Code](https://code.claude.com/docs/en/quickstart), [Pi](https://pi.dev), [Grok Build](https://docs.grok.com/build/overview), [Antigravity](https://antigravity.google/docs/cli) or [OpenCode](https://opencode.ai/docs).";
var noAgentTitleFor = (isMac) => isMac ? "No coding agent found on this Mac" : "No coding agent found on this computer";

// apps/vibest-herdr-app-layout/src/shared/no-agent-notice.ts
var noAgentTitle = () => noAgentTitleFor(window3()?.platform === "macos");
var noAgentLinks = (t, id) => div7().w_full().text_size(BODY).text_color(t.muted).child(TextView.markdown(id, NO_AGENT_INSTALL_LINKS).raw_html(false).selectable(true).on_link_click((url, cx) => cx.open_url(url)));

// apps/vibest-herdr-app-layout/src/shared/this-computer.ts
import { window as window4 } from "herdr";
var thisComputer = () => window4()?.platform === "macos" ? "this Mac" : "this computer";

// apps/vibest-herdr-app-layout/src/shared/vibest-update.ts
var updateTitle = (place) => `Vibest on ${place} is older than the layout.`;

// apps/vibest-herdr-app-layout/src/mods/vibest-first-start/install-line.ts
var INSTALL_LINE = "Read https://raw.githubusercontent.com/vibest-dev/vibest/main/docs/install-with-an-agent.md and follow it to install Vibest on this machine. Then tell me how to start using it.";

// apps/vibest-herdr-app-layout/src/mods/vibest-first-start/view.ts
var FIELD_HEIGHT = 38;
var ROW = 32;
var POPUP_INSET = DIALOG_PAD;
var FOUND_WIDTH = 360;
var LINE_WIDTH = 520;
var WORDS_WIDTH = 400;
var GIVE_LINE = "Give this line to the coding agent you already use. It asks you before it installs anything.";
var GIT_HINT = "Best in a Git repository: each started agent gets its own worktree.";
var bigButton = (t, id, label, primary, disabled, onClick) => actionPill(t, id, label, label, primary, disabled, onClick).h(BUTTON_HEIGHT).px(16);
var footerButton = (t, id, label, primary, disabled, onClick) => dialogButton(t, id, label, label, primary, disabled, onClick).px(16);
var startButton = (t, { starting, start }, make = bigButton) => make(t, "vibest-start", starting ? "Starting…" : "Start Vibest", true, starting, start);
var copyButton = (t, { copied, copy }, line, make = bigButton) => make(t, "line-copy", copied ? "Copied" : "Copy", true, false, (cx) => copy(line, cx));
var lineCard = (t, line) => raisedSurface(t, div8().w_full().px(CARD_INSET_X).py(10)).font_family(monoFont()).text_size(BODY).text_color(t.foreground).child(line);
var failure = (t, text) => div8().text_size(BODY).text_color(destructiveColor(t)).child(text);
var harnessRow = (t, harness, row, fix) => {
  const { icon: look, label } = harnessVisual(harness.id, []);
  const fixLabel = harnessFixLabel(harness);
  return row.h(ROW).px(INLINE_GAP).gap(INLINE_GAP).items_center().rounded(RADIUS).child(harnessRowIcon(look, harness.availability !== "missing")).child(menuLabel(label)).child(menuHint(t, usable(harness) ? "Ready" : harnessProblem(harness.availability))).when(fixLabel !== undefined, (el) => el.child(actionPill(t, `fix-${harness.id}`, controlName(fixLabel, label), fixLabel, false, false, (cx) => fix(harness, cx))));
};
var harnessesStatus = (t, { loading, failed, rows }) => {
  if (rows.length > 0)
    return [];
  const words = failed ? "Couldn't load your coding agents" : loading ? "Looking for coding agents…" : "";
  return [div8().h(ROW).px(INLINE_GAP).flex().items_center().text_size(BODY).text_color(t.muted).child(words)];
};
var foundHarnesses = (t, shown) => {
  const { harnesses, fix } = shown;
  return v_flex4().w(FOUND_WIDTH).max_w_full().mt(32).gap(INLINE_GAP_TIGHT).child(div8().px(CARD_INSET_X).text_size(harnesses.noneInstalled ? BODY : META).font_medium().text_color(harnesses.noneInstalled ? t.foreground : t.muted).child(harnesses.noneInstalled ? noAgentTitle() : "Coding agents on this computer")).when(harnesses.noneInstalled, (el) => el.child(div8().px(CARD_INSET_X).child(noAgentLinks(t, "first-start-install-links")))).child(raisedSurface(t, v_flex4().p(INLINE_GAP_TIGHT)).text_size(BODY).children(harnessesStatus(t, harnesses)).children(harnesses.rows.map((harness) => harnessRow(t, harness, h_flex6(), fix))));
};
var words = (t, title, text) => [
  div8().text_size(TITLE).font_semibold().text_color(t.foreground).child(title),
  ...text === "" ? [] : [div8().max_w(WORDS_WIDTH).text_center().text_color(t.muted).child(text)]
];
var pageContent = (t, shown) => {
  const { page, program } = shown;
  if (page === "stopped")
    return [
      ...words(t, "Vibest isn't running", "Start it to see your projects and agents."),
      div8().mt(INLINE_GAP).child(startButton(t, program)),
      ...program.failed ? [failure(t, "Couldn't start Vibest")] : []
    ];
  if (page === "missing")
    return [
      ...words(t, "Vibest isn't installed yet", GIVE_LINE),
      div8().mt(INLINE_GAP).w(LINE_WIDTH).max_w_full().child(lineCard(t, INSTALL_LINE)),
      div8().mt(INLINE_GAP).child(copyButton(t, program, INSTALL_LINE))
    ];
  if (page === "folder")
    return [
      ...words(t, "Which folder do you want to work in?", "It becomes your first project."),
      div8().mt(INLINE_GAP).child(bigButton(t, "folder-choose", "Choose folder", true, false, shown.chooseFolder)),
      foundHarnesses(t, shown)
    ];
  if (page === "layout-old")
    return words(t, LAYOUT_TOO_OLD, `Vibest on ${thisComputer()} is newer than the layout. Update the layout.`);
  if (page === "vibest-old")
    return [
      ...words(t, updateTitle(thisComputer()), "Update it, then the layout connects by itself."),
      div8().mt(INLINE_GAP).child(bigButton(t, "vibest-open-update", "Update", true, false, shown.openUpdate)),
      div8().mt(INLINE_GAP).child(lineCard(t, UPGRADE_COMMAND)),
      div8().mt(INLINE_GAP).child(copyButton(t, program, UPGRADE_COMMAND))
    ];
  return [];
};
var firstPageView = (t, shown) => v_flex4().id("vibest-first-page").size_full().p(16).gap(INLINE_GAP_TIGHT).items_center().justify_center().text_size(BODY).children(pageContent(t, shown));
var fieldLabel = (t, text) => div8().mt(16).mb(INLINE_GAP_TIGHT).text_size(BODY).font_medium().text_color(t.foreground).child(text);
var folderField = (t, { folder, chooseFolder }) => {
  if (folder === null)
    return button("popup-folder", "Choose folder").w_full().h(FIELD_HEIGHT).gap(INLINE_GAP).items_center().justify_center().rounded(RADIUS).border(1).border_color(t.border).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => chooseFolder(cx)).child(svg4(icon("folder")).size(CHROME_ICON).flex_none().text_color(t.muted)).child("Choose folder");
  const name = folder.directory.split("/").filter(Boolean).at(-1) ?? folder.directory;
  return h_flex6().h(FIELD_HEIGHT).pl(CARD_INSET_X).pr(INLINE_GAP).gap(INLINE_GAP).items_center().rounded(RADIUS).border(1).border_color(t.border).child(appTile(projectMark(name), null, null, t.popover)).child(div8().flex_none().child(name)).child(div8().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(shortPath(folder.directory, home2()))).child(actionPill(t, "popup-folder-change", "Change folder", "Change", false, false, chooseFolder));
};
var harnessField = (t, shown) => {
  const { harnesses, chosen, pick, fix } = shown;
  return v_flex4().id("popup-harnesses").role("radio_group").p(INLINE_GAP_TIGHT).rounded(RADIUS).border(1).border_color(t.border).children(harnessesStatus(t, harnesses)).children(harnesses.rows.map((harness) => {
    if (!usable(harness))
      return harnessRow(t, harness, h_flex6(), fix);
    const on = harness.id === chosen?.id;
    const row = button(`popup-harness-${harness.id}`, controlName("Use", harnessVisual(harness.id, []).label)).role("radio_button").cursor_pointer().when(on, (el) => el.bg(t.border)).when(!on, (el) => el.hover((s) => s.bg(t.hover))).on_click((_e, cx) => pick(harness, cx));
    return harnessRow(t, harness, row, fix).child(svg4(icon("circle-check")).size(CHROME_ICON).flex_none().when(!on, (el) => el.opacity(0)));
  }));
};
var popupBody = (t, shown) => {
  const { page, folder, harnesses } = shown;
  if (page === "stopped")
    return [div8().mt(16).child("Vibest isn't running.")];
  if (page === "missing")
    return [
      div8().mt(16).child(`Vibest isn't installed yet. ${GIVE_LINE}`),
      div8().mt(INLINE_GAP).child(lineCard(t, INSTALL_LINE))
    ];
  if (page !== null)
    return [];
  return [
    fieldLabel(t, "Folder"),
    folderField(t, shown),
    ...folder?.git ? [] : [
      div8().mt(INLINE_GAP_TIGHT).whitespace_normal().text_size(META).line_height(META_LINE).text_color(t.muted).child(GIT_HINT)
    ],
    fieldLabel(t, harnesses.noneInstalled ? noAgentTitle() : "Coding agent"),
    ...harnesses.noneInstalled ? [div8().mb(INLINE_GAP_TIGHT).child(noAgentLinks(t, "popup-install-links"))] : [],
    harnessField(t, shown)
  ];
};
var popupFooter = (t, shown) => {
  const { page, program, folder, chosen, starting, note } = shown;
  if (page === "stopped")
    return dialogFooter(t, {
      leading: program.failed ? [failure(t, "Couldn't start Vibest")] : [],
      trailing: [startButton(t, program, footerButton)]
    });
  if (page === "missing")
    return dialogFooter(t, {
      trailing: [copyButton(t, program, INSTALL_LINE, footerButton)]
    });
  if (page !== null)
    return null;
  return dialogFooter(t, {
    leading: note !== "" ? [failure(t, note)] : [],
    trailing: [
      footerButton(t, "popup-start", starting ? "Starting…" : "Start", true, starting || folder === null || chosen === null, shown.begin)
    ]
  });
};
var popupView = (t, shown) => {
  const footer = popupFooter(t, shown);
  return v_flex4().id("vibest-welcome").track_focus(shown.handle).w_full().min_h(0).text_size(BODY).text_color(t.foreground).child(v_flex4().id("vibest-welcome-body").w_full().min_h(0).overflow_y_scroll().p(POPUP_INSET).child(h_flex6().items_center().justify_between().child(div8().text_size(TITLE).font_semibold().child("Welcome to Vibest")).child(iconButton(t, "popup-close", "x", "Close", shown.dismiss))).child(div8().whitespace_normal().line_height(BODY_LINE).text_color(t.muted).child("The open source alternative to Claude and Cursor Projects.")).child(div8().mt(INLINE_GAP_TIGHT).whitespace_normal().line_height(BODY_LINE).text_color(t.muted).child("Local first. Works with the coding agents you already have.")).children(popupBody(t, shown))).when(footer !== null, (el) => el.child(footer));
};
var terminalBar = (t, title, dismiss) => h_flex6().size_full().pl(CARD_INSET_X).pr(INLINE_GAP_TIGHT).gap(INLINE_GAP).items_center().text_size(BODY).text_color(t.foreground).child(div8().flex_1().min_w(0).truncate().child(title)).child(iconButton(t, "terminal-close", "x", "Close", dismiss));

// apps/vibest-herdr-app-layout/src/mods/vibest-first-start/index.ts
var vibestProgram = new VibestProgram(exec, vibestHome);
var programView = (cx) => ({
  notify: () => cx.notify(),
  spawn: (task) => {
    cx.spawn((running) => task((ms, then) => void running.timer.after(ms, then, { owner: null })), { owner: null });
  }
});
var given = () => props() ?? {};
var inGitRepository = async (directory) => (await exec("git", ["rev-parse", "--show-toplevel"], { cwd: directory }).catch(() => null))?.code === 0;

class FirstStartView extends View {
  feed;
  programView;
  known;
  copied;
  picked;
  folder;
  starting;
  note;
  awaited;
  handle;
  cx;
  init(_props, cx) {
    this.feed = new SharedVibestState;
    this.programView = programView(cx);
    this.known = "waiting";
    this.copied = false;
    this.picked = null;
    this.folder = null;
    this.starting = false;
    this.note = "";
    this.awaited = new Awaited((ms, then) => this.cx.timer.after(ms, then));
    this.handle = cx.focus_handle();
    this.cx = cx;
    if (given().terminalTitle !== undefined)
      return;
    vibestProgram.join(this.programView);
    if (given().overlay)
      this.handle.focus();
  }
  close() {
    vibestProgram.leave(this.programView);
    this.handle.release();
  }
  dismiss() {
    const { overlay } = given();
    if (overlay)
      closeOverlay(overlay);
  }
  copy(line, cx) {
    cx.write_to_clipboard(line);
    this.copied = true;
    cx.notify();
  }
  chooseFolder() {
    this.cx.spawn(async (task) => {
      const directory = await pickFolder({ prompt: "Choose" });
      if (directory === null)
        return;
      this.folder = { projectId: null, directory, git: await inGitRepository(directory) };
      this.note = "";
      task.notify();
    });
  }
  localProject(projectId) {
    const { state } = this.feed;
    return projectFirst(projectGroups2(state), state.localEnvironmentId, projectId);
  }
  begin(folder, harness, cx) {
    if (this.starting)
      return;
    this.starting = true;
    this.note = "";
    cx.notify();
    this.cx.spawn(async (task) => {
      try {
        await startFirst(folder, harness.id, {
          addProject,
          listed: (projectId) => this.awaited.wait(() => this.localProject(projectId)),
          open: async (group, id) => {
            newTop(group, true, undefined, undefined, true);
            await startTop(startRequest(), { harness: id }, "");
          }
        });
        this.dismiss();
      } catch {
        this.note = `Couldn't start ${harnessVisual(harness.id, []).label}`;
        this.starting = false;
        task.notify();
      }
    });
  }
  projectFolder() {
    const { state } = this.feed;
    const member = lastUsedProject(projectGroups2(state))?.members.find((m) => m.environmentId === state.localEnvironmentId);
    if (!member)
      return null;
    const { projectId, directory } = member.project.project;
    return { projectId, directory, git: hasRepositories(member) };
  }
  render() {
    const t = themeColors();
    const { overlay, terminalTitle } = given();
    if (terminalTitle !== undefined)
      return terminalBar(t, terminalTitle, () => this.dismiss());
    const { state } = this.feed;
    if (!checking3()) {
      vibestProgram.follow(state.note, this.programView);
      if (overlay)
        this.awaited.follow(state.note === "");
      if (overlay && nothingLeftToSay(state, this.starting))
        this.dismiss();
    }
    const { vibest, page } = firstStartNow(state, inTheMiddle(), { installed: vibestProgram.installed });
    if (vibest !== "waiting" && vibest !== "looking")
      this.known = vibest;
    const list = harnessView(state, this.feed.harnesses, state.localEnvironmentId);
    const shown = {
      page: vibest === "ready" ? page : this.known === "ready" ? "waiting" : this.known,
      program: {
        starting: vibestProgram.starting,
        failed: vibestProgram.failed,
        copied: this.copied,
        start: () => vibestProgram.start(this.programView),
        copy: (line, cx) => this.copy(line, cx)
      },
      harnesses: { ...offeredHarnesses(list.harnesses), loading: list.loading, failed: list.failed },
      chooseFolder: () => run4("vibest-sidebar.add-project"),
      fix: runFix,
      openUpdate: () => run4("vibest-sidebar.open-update")
    };
    if (!overlay)
      return firstPageView(t, viewState.vibestUpdate.get()?.open ? { ...shown, page: null } : shown);
    const folder = this.folder ?? this.projectFolder();
    const chosen = chosenHarness(list.harnesses, this.picked);
    return popupView(t, {
      ...shown,
      page: this.known === "ready" ? null : this.known,
      handle: this.handle,
      folder,
      chosen,
      starting: this.starting,
      note: this.note,
      chooseFolder: () => this.chooseFolder(),
      fix: (harness) => void runFixAbovePopup(harness),
      pick: (harness, cx) => {
        this.picked = harness.id;
        cx.notify();
      },
      begin: (cx) => {
        if (folder && chosen)
          this.begin(folder, chosen, cx);
      },
      dismiss: () => this.dismiss()
    });
  }
}
export {
  FirstStartView as default
};
