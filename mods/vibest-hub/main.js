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
  return components.size === parts.length && isTree(components) && layout(drawable, data) !== null ? drawable : null;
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
var shown = (value) => value === null ? "" : isList(value) ? value.map(shown).join(", ") : isData(value) ? JSON.stringify(value) : String(value);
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
      return shown(arg("value")).replace(PATH_IN_TEXT, (_all, path) => shown(valueAt(data, path)));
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
var textOf = (value, data) => shown(resolve(value, data));
var pathOf = (value) => value.kind === "path" ? value.path : null;
var showsImage = (node) => node.kind === "text" ? node.text.includes(MARKDOWN_IMAGE) : node.kind === "card" ? showsImage(node.child) : node.kind === "column" || node.kind === "row" ? node.children.some(showsImage) : false;
var layout = (surface, data) => {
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
        const picked = [resolve(c.value, data)].flat().map(shown);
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
var shown2 = (s) => s.address === null ? 0 : 1;
var mainSession = (sessions) => sessions.filter((s) => s.parent === null).sort((a, b) => shown2(b) - shown2(a) || sessionOrder(a, b) || recent(a, b))[0] ?? null;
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

// packages/state/src/attention.ts
var oneLine = (text) => text.replace(/\s+/g, " ").trim();
var placeKey = (environmentId, projectId) => `${environmentId}:${projectId}`;
var projectFinder = (groups) => {
  const groupOf = new Map(groups.flatMap((g) => g.members.map((m) => [placeKey(m.environmentId, m.project.project.projectId), g])));
  return (item) => groupOf.get(placeKey(item.environmentId, item.projectId)) ?? null;
};
var groupByProject = (items, groups) => {
  const projectOf = projectFinder(groups);
  const byKey = new Map;
  for (const item of items) {
    const group = projectOf(item);
    const key = group?.key ?? placeKey(item.environmentId, item.projectId);
    const found = byKey.get(key);
    if (found)
      found.items.push(item);
    else
      byKey.set(key, { group, items: [item] });
  }
  return [...byKey].map(([key, value]) => ({ key, ...value }));
};
var attentionTarget = (group, item) => {
  const here = group.sessions.filter((s) => s.session.environmentId === item.environmentId && s.session.projectId === item.projectId && s.address !== null);
  const session = item.sessionId === null ? mainSession(group.tops.filter((s) => here.includes(s))) : here.find((s) => s.session.sessionId === item.sessionId) ?? null;
  return { session, environmentId: item.environmentId, fresh: true };
};
var issueUpdate = (updates, item) => updates.find((u) => u.environmentId === item.environmentId && u.issueId === item.issueId) ?? null;

// packages/state/src/automations.ts
var import_cronstrue = __toESM(require_cronstrue(), 1);
var UNITS = new Map([
  ["ms", "millisecond"],
  ["s", "second"],
  ["m", "minute"],
  ["h", "hour"],
  ["d", "day"]
]);
var durationText = (every) => {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(ms|s|m|h|d)\s*$/i.exec(every);
  const unit = match ? UNITS.get(match[2].toLowerCase()) : undefined;
  if (!match || unit === undefined)
    return every.trim();
  return `${match[1]} ${unit}${match[1] === "1" ? "" : "s"}`;
};
var DAILY_TIMES = /^At [\d:, and]+$/;
var cronLabel = (cron) => {
  try {
    const text = import_cronstrue.default.toString(cron, { use24HourTimeFormat: true });
    return DAILY_TIMES.test(text) ? `${text}, every day` : text;
  } catch {
    return `Cron ${cron}`;
  }
};
var OFFSET = /\d(?:z|[+-]\d{2}:?\d{2})$/i;
var two = (value) => String(value).padStart(2, "0");
var localTime = (at) => {
  const d = new Date(at);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
};
var triggerWithZone = ({ trigger, timeZone }) => trigger.type === "at" && OFFSET.test(trigger.at) ? triggerLabel(trigger) : `${triggerLabel(trigger)} · ${timeZone}`;
var triggerLabel = (trigger) => {
  if (trigger.type === "every")
    return `Every ${durationText(trigger.every)}`;
  if (trigger.type === "cron")
    return cronLabel(trigger.cron);
  if (trigger.type === "at")
    return `Once, ${OFFSET.test(trigger.at) ? localTime(Date.parse(trigger.at)) : trigger.at.replace("T", " ")}`;
  return `On ${trigger.server} ${trigger.event}`;
};
var STATUS_TEXT = new Map([
  ["active", "Active"],
  ["paused", "Paused"],
  ["done", "Done"]
]);
var ago = (at, now) => {
  const text = relativeTime(at, now);
  return text === "now" ? text : `${text} ago`;
};
var timeLeft = (at, now) => {
  const minutes = Math.floor((at - now) / 60000);
  if (minutes < 1)
    return "<1m";
  const hours = Math.floor(minutes / 60);
  const parts = hours < 24 ? [`${hours}h`, `${minutes % 60}m`] : [`${Math.floor(hours / 24)}d`, `${hours % 24}h`];
  return parts.filter((part) => !part.startsWith("0")).join(" ");
};
var nextRun = (automation, now) => {
  const at = automation.retryAt ?? automation.nextDueAt;
  if (automation.status !== "active" || at === undefined)
    return "—";
  return at <= now ? "now" : `in ${timeLeft(at, now)}`;
};
var isOver = ({ status, trigger, nextDueAt }, now) => status === "done" || status === "paused" && trigger.type === "at" && (nextDueAt ?? 0) <= now;
var latest = (automation) => automation.lastRunAt ?? automation.updatedAt;
var due = ({ retryAt, nextDueAt }) => retryAt ?? nextDueAt ?? Number.MAX_SAFE_INTEGER;
var automationSections = (automations, now) => {
  const over = automations.filter((a) => isOver(a, now));
  const paused = automations.filter((a) => a.status === "paused" && !isOver(a, now));
  return [
    {
      title: "Active",
      shown: Number.MAX_SAFE_INTEGER,
      items: automations.filter((a) => a.status === "active").sort((a, b) => due(a) - due(b))
    },
    { title: "Paused", shown: 5, items: paused.sort((a, b) => b.updatedAt - a.updatedAt) },
    { title: "Finished", shown: 0, items: over.sort((a, b) => latest(b) - latest(a)) }
  ].filter((section) => section.items.length > 0);
};
var hasFailed = (automation, now) => automation.lastOutcome === "failed" && !isOver(automation, now);
var automationNow = (automation, now) => {
  if (hasFailed(automation, now))
    return "Last run failed";
  if (automation.status === "active")
    return automation.trigger.type === "event" ? "Waiting for the event" : `Next run ${nextRun(automation, now)}`;
  return automation.lastRunAt === undefined ? "Never ran" : `Ran ${ago(automation.lastRunAt, now)}`;
};
var counted = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`;
var runCounts = ({ runCount, failures }) => {
  const successful = counted(runCount, "successful run");
  return failures === 0 ? successful : `${successful} · ${counted(failures, "failure")} in a row`;
};
var titleOf = ({ title, sessionId }) => title === sessionId ? "Untitled session" : title;
var runningName = (group, ref) => {
  const known = group?.sessions.find((s) => sameSession(s.session, ref));
  return known ? titleOf(known.session) : null;
};
var creatorOf = (automation, group, nameOf = (ref) => runningName(group, ref)) => {
  if (automation.actor.type !== "session")
    return null;
  const { sessionId } = automation.actor;
  const target = group === null ? null : attentionTarget(group, { ...automation, sessionId });
  return {
    name: nameOf({ environmentId: automation.environmentId, sessionId }) ?? sessionId,
    opens: target?.session ? target : null
  };
};
var recipientOf = ({ target, environmentId }) => target?.type === "send" ? { environmentId, sessionId: target.sessionId } : null;
var sessionToOpen = (automation, group, creator) => {
  const recipient = recipientOf(automation);
  if (recipient === null) {
    return creator !== undefined ? creator?.opens ?? null : creatorOf(automation, group)?.opens ?? null;
  }
  if (group === null)
    return null;
  const target = attentionTarget(group, { ...automation, sessionId: recipient.sessionId });
  return target?.session ? target : null;
};
var sentTo = ({ action, target, actor }) => {
  if (action.type === "code")
    return null;
  if (target !== undefined)
    return target.type === "send" ? target.sessionId : null;
  return actor.type === "session" ? actor.sessionId : null;
};
var outputOf = (automation) => {
  const output = automation.lastOutput;
  if (!output || output === `Sent prompt to ${sentTo(automation)}`)
    return null;
  return output;
};
var destination = ({ target }, recipient, creator) => {
  if (target?.type === "run")
    return `starts a new ${target.agent} session each time`;
  if (target?.type === "send")
    return `sends to ${recipient ?? `session ${target.sessionId}`}`;
  return creator === null ? null : `sends to ${creator.name}, the session that created it`;
};
var targetText = (automation, recipient, creator) => {
  if (automation.invalidTarget !== undefined)
    return `Can't send: ${automation.invalidTarget}`;
  const where = destination(automation, recipient, creator);
  if (automation.action.type === "code")
    return where === null ? "Only when the code returns send, to the target the code names" : `Only when the code returns send: ${where}. The code may name another target.`;
  return where === null ? null : where[0].toUpperCase() + where.slice(1);
};
var fenced = (text, language = "") => {
  const longest = Math.max(0, ...[...text.matchAll(/`+/g)].map((m) => m[0].length));
  const fence = "`".repeat(Math.max(3, longest + 1));
  return `${fence}${language}
${text}
${fence}`;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/index.ts
import { h_flex as h_flex10, v_flex as v_flex9 } from "gpui-base";
import { div as div11, View } from "gpui-kit";
import { checking as checking4, notify as notify2, run as run4, window as window4 } from "herdr";

// packages/schema/src/text.ts
var MARK = "…";
var firstLine = (text, mark = MARK) => {
  const end = text.indexOf(`
`);
  return end === -1 ? text : `${text.slice(0, end).trimEnd()}${mark}`;
};

// packages/state/src/project-focus.ts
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

// packages/state/src/issues.ts
var artifactHeading = (text) => /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(text)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim() ?? "";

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

// apps/vibest-herdr-app-layout/src/shared/agent-questions.ts
import { h_flex as h_flex5, Scrollbar, v_flex as v_flex4 } from "gpui-base";
import { div as div5 } from "gpui-kit";
import { checking as checking3, window as window3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/attention-card.ts
import { h_flex as h_flex4, v_flex as v_flex3 } from "gpui-base";
import { div as div4 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/attention-selection.ts
var askKey = (item) => {
  if ("attentionId" in item)
    return `${item.environmentId}:${item.attentionId}`;
  const session = "agent" in item ? item.agent.session : item;
  return `${sessionKey(session)}:${item.requestId ?? ""}`;
};

class AttentionSelection {
  selected = null;
  last = null;
  closed = false;
  leave() {
    if (this.closed)
      this.last = null;
  }
  follow(items, filled, isClosed) {
    const selected = items.find((item) => askKey(item) === this.selected);
    const kept = !selected && this.last && askKey(this.last) === this.selected && filled(this.selected) ? this.last : null;
    const chosen = kept ?? selected ?? items[0];
    this.closed = kept !== null && isClosed(kept);
    this.last = chosen ?? null;
    this.selected = chosen ? askKey(chosen) : null;
    return chosen;
  }
}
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
var placeLabel = (environmentId, label) => label === environmentId ? undefined : label?.replace(` (${environmentId})`, "");
var environmentName = (place) => place.label === null ? "This computer" : placeLabel(place.environmentId, place.label) ?? "Remote environment";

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
var RADIUS_SMALL = 4;
var CARD_RADIUS = 10;
var CLEAR = "#00000000";
var CARD_INSET_X = 8;
var CONTROL_INSET_X = 8;
var SECTION_GAP = 8;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var ROW_HEIGHT = 24;
var HEADING_HEIGHT = 28;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};
var raisedSurface = (t, el) => el.rounded(CARD_RADIUS).border(1).border_color(t.border).bg(t.surface);

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div as div2, image, svg } from "gpui-kit";
var RADIUS_RATIO = 0.28;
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
var tileRadius = (size) => Math.round(size * RADIUS_RATIO);
var tile = (size, fill, content) => {
  const radius = tileRadius(size);
  return h_flex().relative().size(size).flex_none().items_center().justify_center().rounded(radius).bg(fill).border(1).border_color("#0000001f").shadow_xs().child(content).child(div2().absolute().top(0).left(0).right(0).h(size / 2).rounded_t(radius - 1).bg("#ffffff2e"));
};

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var HIT_BOX = 24;
var CHROME_ICON = 16;
var icon = (name) => name.endsWith(".svg") ? name : `mods/vibest-sidebar/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.border)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var TITLE = 16;
var BODY = 14;
var META = 12;
var BODY_LINE = "20px";
var META_LINE = "16px";

// apps/vibest-herdr-app-layout/src/shared/card.ts
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(ROW_HEIGHT).px(CONTROL_INSET_X).items_center().justify_center().rounded(RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(BODY).line_height(BODY_LINE).font_medium().text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.hover))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/selectable-text.ts
import { h_flex as h_flex3, TextView, v_flex as v_flex2 } from "gpui-base";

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
var view = (id, source) => TextView.markdown(id, source).raw_html(false).selectable(true).on_link_click((url, cx) => cx.open_url(url));
var plain = (id, text) => view(id, plainSource(text));
var markdown = (t, shown, item, id, text) => {
  const blocks = shown.blocks(item, id, text);
  if (blocks.length === 0)
    return view(id, text);
  return v_flex2().gap(INLINE_GAP).child(view(id, text)).child(h_flex3().flex_wrap().gap(INLINE_GAP).children(blocks.map((code, i) => {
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
var fieldsAtFirst = (surface) => fieldsOf(layout(surface, surface.data));
var mountUi = (surface) => ({
  state: "drawn",
  surface,
  data: copyData(surface.data),
  words: new Map(fieldsAtFirst(surface).map(({ id, value }) => [id, value])),
  missed: null
});
var filledIn = (shown) => shown?.state === "drawn" && (JSON.stringify(shown.data) !== JSON.stringify(shown.surface.data) || fieldsAtFirst(shown.surface).some(({ id, value }) => shown.words.get(id) !== value));
var mark = (t, round, on) => h_flex4().size(MARK2).flex_none().items_center().justify_center().rounded(round ? MARK2 / 2 : RADIUS_SMALL).border(1).border_color(on ? t.accent : t.input).bg(on ? t.accent : t.background).text_size(META).text_color(t.accent_foreground).child(on ? round ? "•" : "✓" : "");
var pressable = (el, disabled, onPress) => el.on_mouse_down("left", (_e, cx) => cx.stop_propagation()).when(!disabled, (it) => it.cursor_pointer().on_click((_e, cx) => {
  cx.stop_propagation();
  onPress(cx);
}));
var drawnUi = (t, item, shown, tree, ui) => {
  const disabled = ui.sending || ui.closed;
  const at = (id) => `att-${item.attentionId}-${id}`;
  const quiet = (id, text) => div4().text_size(BODY).text_color(t.muted).child(plain(at(id), text));
  const label = (id, text) => div4().text_size(BODY).font_medium().text_color(t.foreground).child(plain(at(id), text));
  const fieldError = (id, text) => div4().w_full().whitespace_normal().text_size(META).line_height(META_LINE).text_color(t.ansi1).child(plain(at(id), text));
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
        return grown(d.kind === "column" ? v_flex3() : h_flex4().flex_wrap(), d.grow).gap(UI_GAP).when(d.align === "start", (it) => it.items_start()).when(d.align === "center", (it) => it.items_center()).when(d.align === "end", (it) => it.items_end()).when(d.justify === "center", (it) => it.justify_center()).when(d.justify === "end", (it) => it.justify_end()).when(d.justify === "spaceBetween", (it) => it.justify_between()).children(d.children.map(node));
      case "card":
        return grown(v_flex3(), d.grow).p(UI_INSET).rounded(RADIUS).border(1).border_color(t.border).bg(t.background).child(node(d.child));
      case "divider":
        return div4().h(1).flex_none().bg(t.border);
      case "text":
        return d.caption ? grown(quiet(d.id, d.text), d.grow) : grown(div4(), d.grow).text_size(BODY).text_color(t.foreground).child(markdown(t, ui.bodies, item.attentionId, at(d.id), d.text));
      case "button": {
        if (ui.away)
          return div4();
        const reply = d.reply;
        const missed = !ui.closed && d.blocked !== null && shown.missed === d.id;
        return h_flex4().gap(INLINE_GAP).items_center().child(actionPill(t, at(d.id), d.label, d.label, d.primary, reply === null || disabled, (cx) => {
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
        const frame = div4().px(CONTROL_INSET_X).rounded(RADIUS).border(1).border_color(t.input).bg(t.background).text_size(BODY).text_color(t.foreground).when(!ui.closed, (el) => el.on_mouse_down("left", (_e, cx) => cx.stop_propagation()));
        return grown(v_flex3(), d.grow).gap(INLINE_GAP_TIGHT).when(d.label !== "", (it) => it.child(label(d.id + "-label", d.label))).child(ui.closed ? frame.py(INLINE_GAP).min_h(FIELD_HEIGHT).max_h(LONG_FIELD_HEIGHT).id(at(d.id)).overflow_y_scroll().child(plain(at(d.id + "-draft"), words)) : d.long ? frame.py(INLINE_GAP).h(LONG_FIELD_HEIGHT).when(input !== null, (el) => el.child(input.size_full().disabled(disabled))) : frame.h(FIELD_HEIGHT).flex().items_center().when(input !== null, (el) => el.child(input.h_full().disabled(disabled)))).when(d.error !== null && d.error !== "", (it) => it.child(fieldError(d.id + "-error", d.error)));
      }
      case "check":
        return v_flex3().gap(INLINE_GAP_TIGHT).child(pressable(h_flex4().id(at(d.id)).gap(UI_GAP).items_start(), disabled, (cx) => put(d.path, !d.on, cx)).child(mark(t, false, d.on).mt(2)).child(div4().flex_1().min_w(0).whitespace_normal().text_size(BODY).line_height(BODY_LINE).child(d.label))).when(d.error !== null && d.error !== "", (it) => it.child(fieldError(d.id + "-error", d.error)));
      case "choice": {
        const option = (each, i) => d.chips ? actionPill(t, at(`${d.id}-${i}`), each.label, each.label, each.on, disabled, (cx) => put(d.path, chosen(d, each.value), cx)) : pressable(h_flex4().id(at(`${d.id}-${i}`)).gap(UI_GAP).items_start(), disabled, (cx) => put(d.path, chosen(d, each.value), cx)).child(mark(t, !d.many, each.on).mt(2)).child(div4().flex_1().min_w(0).whitespace_normal().text_size(BODY).line_height(BODY_LINE).child(each.label));
        return grown(v_flex3(), d.grow).gap(UI_GAP).when(d.label !== "", (it) => it.child(label(d.id + "-label", d.label))).child((d.chips ? h_flex4().flex_wrap() : v_flex3()).gap(UI_GAP).children(d.options.map(option))).when(d.error !== null && d.error !== "", (it) => it.child(fieldError(d.id + "-error", d.error)));
      }
    }
  };
  const { body, dock } = splitAnswer(tree);
  const awayFields = dock !== null && ui.away && dock.kind === "column" ? dock.children.filter((child) => child.kind === "field") : null;
  const drawnDock = dock === null ? null : dock.kind === "column" && awayFields !== null ? awayFields.length === 0 ? null : node({ ...dock, children: awayFields }) : node(dock);
  return { body: node(body), dock: drawnDock };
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

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
import { checking, panes, shared as shared4, spaces as spaces2 } from "herdr";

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
import { layout as layout2, window } from "herdr";
var liveLayout = () => {
  const raw = layout2();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
};
var lightsShown = () => {
  const w = window();
  return w?.platform === "macos" && !w.fullscreen;
};

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared2, shared as shared2, spaces } from "herdr";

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
var linkedSession = async ({ sessionId, environmentId }) => (await call("session.get", { params: { sessionId }, environmentId }))?.session;
var issueOf = async (projectId, environmentId, issueId) => (await call("issue.get", { params: { issueId }, projectId, environmentId }))?.issue ?? null;
var stepAutomation = async (step, { automationId, environmentId }) => {
  const request = { params: { automationId }, environmentId };
  if (step === "pause")
    await call("automation.pause", request);
  else if (step === "resume")
    await call("automation.resume", request);
  else
    await call("automation.runNow", request);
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
var readPanel = (key = panelProject().key, member) => projectPanel(viewState.panels.get(), key, () => hasRepository(key, member));
var setPanel = (next, key = panelProject().key) => {
  viewState.panels.setIfChanged(replacePanel(viewState.panels.get(), key, next));
};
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
var showItem = (item, keep = false, key) => {
  if (isInspectorTab(item))
    setShared6(SIGNAL.panelShownAt, String(Date.now()));
  setPanel(openItem(readPanel(key), item, keep), key);
  if (panelMode(liveLayout()) === "chat")
    setPanelMode("panel");
};
var showPanelIssue = (issueId, key) => {
  setShared6(SIGNAL.panelIssue, issueId);
  showItem("issues", false, key);
  if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
    setPanelMode("split");
};

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;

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

// apps/vibest-herdr-app-layout/src/shared/agent-questions.ts
var NOTIFICATION_SPACE = 96;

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
    if (!checking3() && window3()?.visible && !state.note) {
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
var scrolledDetail = (id, content) => v_flex4().relative().flex_1().min_h(0).child(v_flex4().id(id).size_full().overflow_y_scroll().child(content)).child(Scrollbar.vertical(id).mode("always").absolute().inset_0());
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
  const text = (value) => div5().whitespace_normal().text_size(BODY).line_height(BODY_LINE).text_color(t.foreground).child(value);
  const quiet = (value) => div5().whitespace_normal().text_size(BODY).text_color(t.muted).child(value);
  const explain = (value) => div5().whitespace_normal().text_size(META).line_height(META_LINE).text_color(t.muted).child(value);
  const fieldsCol = v_flex4().flex_none().gap(SECTION_GAP).when(!!more, (el) => el.child(div5().text_size(BODY).text_color(t.foreground).child(markdown(t, bodies, key, "attention-asked-" + key, more)))).children(facts.map((fact, i) => explain(plain(`attention-fact-${key}-${i}`, fact))));
  const dock = v_flex4().flex_none().gap(INLINE_GAP);
  const actions = h_flex5().flex_wrap().gap(INLINE_GAP).items_center();
  if (draft) {
    const send = (payload, cx) => answer(draft, payload, cx);
    const { answer: reply, fields, missing } = draft.form;
    for (const field of fields) {
      const id = `${key}-${field.key}`;
      const section = v_flex4().gap(INLINE_GAP);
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
        })).child(mark(t, single, on).mt(2)).child(v_flex4().flex_1().min_w(0).gap(2).child(text(option.label)).when(!!option.description, (el) => el.child(explain(option.description)))));
      }
      if (takesWords(field)) {
        const words = draft.words.get(field.key);
        const frame = div5().rounded(RADIUS).border(1).border_color(t.input).bg(t.background).p(CONTROL_INSET_X).text_size(BODY).text_color(t.foreground);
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
            actions.child(button(`${key}-${decision}`, label).disabled(disabled).min_w(0).px(CONTROL_INSET_X).py(4).rounded(RADIUS).border(1).border_color(t.border).bg(t.background).text_size(BODY).font_medium().text_color(disabled ? t.dim : t.foreground).when(!disabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_, cx) => decide(cx))).child(div5().min_w(0).child(label)));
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
var agentDetail = (t, group, item, draft, isClosed, status, isBeside, bodies, inputs, answer) => {
  const { agent, summary, updatedAt } = item;
  const { session } = agent;
  const key = askKey(item);
  const request = draft?.request;
  const form = request && "fields" in request ? request : null;
  const subagent = form ? form.metadata.subagent : request && "subagent" in request ? request.subagent : null;
  const small = (value) => div5().text_size(META).text_color(t.muted).child(value);
  const who = [session.title, subagent, harnessVisual(session.harness, []).label, ago(updatedAt, Date.now())].filter(Boolean);
  const { fieldsCol, dock } = agentBodyParts(t, {
    group,
    item,
    draft,
    isClosed,
    status,
    isBeside,
    inline: false,
    bodies,
    inputs,
    answer
  });
  const content = v_flex4().flex_none().gap(SECTION_GAP * 2).child(small(who.join(" · "))).child(div5().text_size(TITLE).font_semibold().text_color(t.foreground).child(plain("attention-title-" + key, form?.title ?? summary))).child(fieldsCol);
  return raisedSurface(t, v_flex4().flex_1().min_w(0).h_full()).p(CARD_INSET_X * 2).child(scrolledDetail("attention-detail-" + key, content.child(dock).pb(NOTIFICATION_SPACE)));
};

// apps/vibest-herdr-app-layout/src/shared/ask-detail.ts
import { h_flex as h_flex6, v_flex as v_flex6 } from "gpui-base";
import { div as div7 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/part.ts
import { v_flex as v_flex5 } from "gpui-base";
import { div as div6 } from "gpui-kit";
var part = (t, label, body) => v_flex5().gap(INLINE_GAP).child(div6().text_size(META).font_medium().text_color(t.muted).child(label)).child(body);

// apps/vibest-herdr-app-layout/src/shared/ask-detail.ts
var askerPart = (t, item, context, open, withForm, prose) => {
  if (context === null)
    return null;
  const asked = v_flex6().gap(SECTION_GAP).child(part(t, "Asked by", h_flex6().gap(INLINE_GAP).items_center().child(div7().flex_1().min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(`${harnessVisual(context.harness, []).label} · ${context.title}`)).when(open !== null, (el) => el.child(open))));
  if (withForm)
    return asked;
  return asked.when(!!context.task, (el) => el.child(part(t, "Working on", prose(`attention-task-${item.attentionId}`, context.task))));
};
var dismissOrResolveButton = (t, item, onPress) => {
  const dismiss = asksForm(item);
  const verb = dismiss ? "Dismiss" : "Resolve";
  return iconButton(t, `attention-resolve-${item.attentionId}`, dismiss ? "x" : "check", controlName(verb, item.summary), onPress).tooltip(verb);
};
var askDetail = (t, state, view) => {
  const { group, tile, item, closed, issue, context, target, shown, sending, isBeside } = view;
  const machine = environmentName(environmentPlace(state, item.environmentId));
  const disconnected = isDisconnected(state, item.environmentId);
  const issueLine = issue === null || issue === "loading" ? null : `I-${issue.number} · ${issue.title} · ${issue.status.replaceAll("_", " ")}`;
  const key = askKey(item);
  const tree = shown?.state === "drawn" ? layout(shown.surface, shown.data) : null;
  const withForm = hasForm(shown?.state ?? null, tree);
  const away = disconnected ? `${cannotWatch(state.note) ? state.note : `${machine} is disconnected`}. Answer when it is back.` : null;
  const prose = (id, text) => div7().text_size(BODY).text_color(t.foreground).child(markdown(t, view.bodies, item.attentionId, id, text));
  const open = group === null || !target?.session || isBeside ? null : actionPill(t, `attention-open-${item.attentionId}`, controlName("Open session for", item.summary), "Open session", false, false, (cx) => openSessionOrStart(group, target, cx));
  const asker = askerPart(t, item, context, open, withForm, prose);
  const parts = shown?.state === "drawn" && tree ? drawnUi(t, item, shown, tree, {
    sending,
    closed,
    away: !closed && disconnected,
    bodies: view.bodies,
    inputs: view.inputs,
    answer: (message, cx) => view.send(message, cx)
  }) : null;
  const answer = parts ? parts.body : away === null && shown?.state === "failed" ? h_flex6().gap(INLINE_GAP).items_center().child(div7().flex_1().min_w(0).text_size(BODY).text_color(t.ansi1).child(plain("attention-failed-" + key, "Couldn't load the form: " + shown.why))).child(actionPill(t, "attention-retry", "Try again", "Try again", false, false, (cx) => view.retry(cx))) : away === null && shown?.state === "loading" ? div7().text_size(BODY).text_color(t.muted).child("Loading the form…") : h_flex6().gap(INLINE_GAP).items_center().child(div7().flex_1().text_size(BODY).text_color(t.muted).child(away ?? (item.sessionId === null ? "No session asked this, so there is no one to answer. Resolve it when it is done." : "No form for this one. Answer in the session, in your own words.")));
  const content = v_flex6().flex_none().gap(SECTION_GAP * 2).child(v_flex6().gap(INLINE_GAP).child(h_flex6().gap(INLINE_GAP).items_center().text_size(META).text_color(t.muted).when(tile !== null, (el) => el.child(tile)).child(`${group?.label ?? "Unknown project"} · ${machine} · ${ago(item.updatedAt, Date.now())}`)).child(div7().text_size(TITLE).font_semibold().text_color(disconnected ? t.dim : t.foreground).child(plain("attention-summary-" + key, item.summary)))).when(issueLine !== null, (el) => el.child(part(t, "Issue", group === null || disconnected ? div7().text_size(BODY).text_color(t.muted).child(issueLine) : button("attention-issue-" + item.issueId, "Open", issueLine).text_size(BODY).text_color(t.foreground).cursor_pointer().hover((row) => row.text_color(t.accent)).on_click((_, cx) => showAttentionIssue(group, item, lastActiveProjectTab(readProjectTabs(), group.key), {
    conversation: (shown, top) => openTop(shown, top, cx),
    home: showProjectHome,
    issue: showPanelIssue
  })).child(issueLine)))).when(asker !== null, (el) => el.child(asker)).child(part(t, "Your answer", answer));
  return raisedSurface(t, v_flex6().flex_1().min_w(0).h_full()).p(CARD_INSET_X * 2).gap(SECTION_GAP).child(scrolledDetail("attention-detail-" + key, content)).when(closed, (el) => el.child(div7().flex_none().text_size(BODY).text_color(t.blocked).child("Closed elsewhere. Your answer was not sent."))).when(!closed && parts !== null && away !== null, (el) => el.child(div7().flex_none().text_size(BODY).text_color(t.blocked).child(away))).when(!!parts?.dock, (el) => el.child(v_flex6().flex_none().child(parts.dock)));
};

// apps/vibest-herdr-app-layout/src/shared/inputs.ts
import { Input, InputState, Textarea, TextareaState } from "gpui-base";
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
        field: long ? { area: TextareaState.new(options) } : { input: InputState.new(options) },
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
import { appHome as appHome2, exec } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex7 } from "gpui-base";
import { div as div8, image as image2 } from "gpui-kit";
var SIDEBAR_TILE = 18;
var TILE = SIDEBAR_TILE;
var LETTERS = 0.46;
var BADGE = 10;
var badged = (size, body, badge, ring, name) => div8().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div8().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));
var appTile = (mark, picture, badge, ring, name, size = TILE) => badged(size, picture === null ? tile(size, mark.color, div8().text_size(size * LETTERS).font_semibold().text_color("#ffffff").child(mark.text)) : tile(size, "#ffffff", image2(picture).size(size - 2).rounded(tileRadius(size) - 1)), badge, ring, name);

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

// apps/vibest-herdr-app-layout/src/shared/sidebar-toggle.ts
import { run as run3 } from "herdr";
var BAR_HEIGHT = 40;
var BAR_PAD = BAR_TOP - EDGE - CARD_BORDER;
var SHOW_SIDEBAR_ICON = "panel-left";
var barInset = (sidebarHidden) => lightsShown() && sidebarHidden ? LIGHTS_INSET - CARD_BORDER : 0;
var showSidebarButton = (t, id) => iconButton(t, id, SHOW_SIDEBAR_ICON, "Show sidebar", () => run3("layout.toggle", { id: "sidebar" }));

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

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/automation-detail.ts
import { h_flex as h_flex8, TextView as TextView2, v_flex as v_flex7 } from "gpui-base";
import { div as div9 } from "gpui-kit";
var CODE_MAX = 420;
var autoActions = (t, view, opens, disconnected) => {
  const { automation, group } = view;
  const blocked = disconnected || view.busy;
  const paused = automation.status === "paused";
  const toggle = paused ? { label: "Resume", step: "resume" } : { label: "Pause", step: "pause" };
  return h_flex8().flex_wrap().gap(INLINE_GAP).when(automation.status !== "done", (el) => el.child(actionPill(t, `automation-toggle-${automation.automationId}`, controlName(toggle.label, automation.name), toggle.label, false, blocked, (cx) => view.step(toggle.step, cx)))).child(actionPill(t, `automation-run-${automation.automationId}`, controlName("Run now", automation.name), "Run now", false, blocked || automation.status === "done", (cx) => view.step("run", cx))).when(group !== null && opens !== null, (el) => el.child(actionPill(t, `automation-open-${automation.automationId}`, controlName("Open session for", automation.name), "Open session", false, false, (cx) => openSessionOrStart(group, opens, cx))));
};
var autoDetail = (t, state, view) => {
  const { automation, group, tile } = view;
  const now = Date.now();
  const machine = environmentName(environmentPlace(state, automation.environmentId));
  const disconnected = isDisconnected(state, automation.environmentId);
  const status = disconnected ? "disconnected" : STATUS_TEXT.get(automation.status) ?? automation.status;
  const id = automation.automationId;
  const action = automation.action;
  const creator = creatorOf(automation, group, (ref) => view.nameOf(ref));
  const opens = sessionToOpen(automation, group, creator);
  const recipient = recipientOf(automation);
  const target = targetText(automation, recipient && view.nameOf(recipient), creator);
  const output = outputOf(automation);
  const prose = (key, text) => div9().text_size(BODY).text_color(t.foreground).child(TextView2.markdown(key, text).raw_html(false).selectable(true));
  const block = (key, text, language = "") => v_flex7().id(`${key}-scroll`).max_h(CODE_MAX).overflow_y_scroll().child(prose(key, fenced(text, language)));
  const line = (text) => div9().text_size(BODY).text_color(t.foreground).child(text);
  const note = (text) => div9().whitespace_normal().text_size(META).text_color(t.muted).child(text);
  const when = [
    triggerWithZone(automation),
    automation.trigger.type === "cron" ? `Cron ${automation.trigger.cron}` : null,
    automation.status === "active" && !disconnected ? `${automation.retryAt === undefined ? "Next run" : "Next retry"} ${nextRun(automation, now)}` : null,
    automation.expiresAt === undefined ? null : `Ends ${new Date(automation.expiresAt).toLocaleString()}`
  ].filter((part) => part !== null);
  const lastRun = automation.lastRunAt === undefined ? "Hasn't run yet" : `${ago(automation.lastRunAt, now)}${automation.lastOutcome ? ` · ${automation.lastOutcome}` : ""}`;
  const whatItDoes = action.type === "prompt" ? part(t, "Prompt", prose(`automation-prompt-${id}`, action.prompt)) : part(t, "Code", v_flex7().gap(INLINE_GAP).when(action.codeFile !== undefined, (el) => el.child(note(action.codeFile))).child(block(`automation-code-${id}`, action.code, "js")).when(action.codeArgs !== undefined, (el) => el.child(part(t, "Arguments", block(`automation-args-${id}`, JSON.stringify(action.codeArgs, null, 2), "json")))));
  return raisedSurface(t, v_flex7().flex_1().min_w(0)).p(12).gap(SECTION_GAP * 2).child(v_flex7().gap(INLINE_GAP).child(h_flex8().gap(INLINE_GAP).items_center().text_size(META).text_color(t.muted).when(tile !== null, (el) => el.child(tile)).child(div9().flex_1().min_w(0).truncate().child(`${group?.label ?? "Unknown project"} · ${machine} · ${status}`)).child(iconButton(t, "automation-close", "x", "Close details", (cx) => view.close(cx)))).child(div9().text_size(TITLE).font_semibold().text_color(disconnected ? t.dim : t.foreground).child(automation.name)).child(autoActions(t, view, opens, disconnected))).child(part(t, "When", v_flex7().gap(2).children(when.map(line)))).when(target !== null, (el) => el.child(part(t, "Where", line(target)))).child(whatItDoes).child(part(t, "Last run", v_flex7().gap(INLINE_GAP).child(line(lastRun)).child(note(runCounts(automation))).when(output !== null, (el) => el.child(block(`automation-output-${id}`, output))))).when(automation.state !== undefined, (el) => el.child(part(t, "Saved state", block(`automation-state-${id}`, JSON.stringify(automation.state, null, 2), "json")))).when(creator !== null && creator.opens === null, (el) => el.child(part(t, "Created by", line(`${creator.name} · can't be opened`)))).child(note(`Created ${ago(automation.createdAt, now)}`));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/automation-list.ts
import { h_flex as h_flex9, v_flex as v_flex8 } from "gpui-base";
import { div as div10 } from "gpui-kit";
var LIST_ROW_Y = 8;
var FEW = 3;
var automationRow = (t, state, view) => {
  const { automation, group, tile, on, now } = view;
  const disconnected = isDisconnected(state, automation.environmentId);
  const machine = environmentPlace(state, automation.environmentId).label;
  const failed = !disconnected && hasFailed(automation, now);
  const facts = [
    group?.label ?? "Unknown project",
    ...machine === null ? [] : [machine],
    triggerLabel(automation.trigger)
  ];
  const factsText = facts.join(" · ");
  return button(`automation-${automation.automationId}`, controlName(on ? "Close" : "Show", automation.name)).w_full().flex_row().items_center().gap(INLINE_GAP).px(CONTROL_INSET_X).py(LIST_ROW_Y).rounded(RADIUS).cursor_pointer().when(on, (el) => el.bg(t.selected)).when(!on, (el) => el.hover((s) => s.bg(t.hover))).on_click((_e, cx) => {
    view.choose(cx);
  }).when(tile !== null, (el) => el.child(tile)).child(v_flex8().flex_1().min_w(0).gap(2).child(div10().id(`automation-name-${automation.automationId}`).truncate().text_size(BODY).text_color(disconnected ? t.muted : t.foreground).tooltip(automation.name).child(automation.name)).child(div10().id(`automation-facts-${automation.automationId}`).truncate().text_size(META).text_color(t.muted).tooltip(factsText).child(factsText))).child(div10().flex_none().text_size(META).text_color(failed ? t.blocked : t.muted).child(disconnected ? "Disconnected" : automationNow(automation, now)));
};
var automationSection = (t, { title, items, shown }, open, fold, row) => {
  const few = Math.max(shown, FEW);
  const folds = items.length > few;
  const toggle = () => button(`automation-fold-${title}`, open ? `Show fewer ${title}` : `Show all ${title}`).px(CONTROL_INSET_X).py(LIST_ROW_Y).rounded(RADIUS).text_size(BODY).text_color(t.muted).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => fold(cx)).child(open ? "Show less" : "Show all");
  return v_flex8().gap(2).child(h_flex9().gap(INLINE_GAP_TIGHT).items_center().px(CONTROL_INSET_X).h(HEADING_HEIGHT).child(div10().text_size(META).font_medium().text_color(t.muted).child(title)).child(div10().text_size(META).text_color(t.muted).child(String(items.length)))).when(folds && open, (el) => el.child(toggle())).children((open ? items : items.slice(0, few)).map(row)).when(folds && !open, (el) => el.child(toggle()));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/index.ts
var PAGE_X = 16;
var LIST_WIDTH = 320;
var LIST_TITLE_MAX = 40;
var PROJECT_TILE = 22;
var autoKey = (automation) => `${automation.environmentId}:${automation.automationId}`;
var PAGE_COPY = new Map([
  [
    "attention",
    {
      title: "Attention",
      description: "Decisions, reviews and blockers your agents are waiting on, in every project."
    }
  ],
  [
    "automation",
    { title: "Automation", description: "Scheduled and event-driven runs your agents set up, in every project." }
  ]
]);
var STEP_VERB = new Map([
  ["pause", "pause"],
  ["resume", "resume"],
  ["run", "run"]
]);
var hubData = () => {
  const stored = viewState.hub.get();
  return stored === null ? null : { ...stored, revision: stored.revision ?? 0, attention: viewState.attention.get() };
};

class Hub extends View {
  feed;
  on;
  seen;
  inputs;
  busy;
  tiles;
  cx;
  card;
  selection;
  bodies;
  selectedAutomation;
  hovered;
  opened;
  names;
  init(_props, cx) {
    this.feed = new SharedVibestState;
    this.busy = new Set;
    this.cx = cx;
    this.card = cx.focus_handle();
    this.on = false;
    this.seen = null;
    this.inputs = new Inputs(cx, () => {
      return;
    });
    this.tiles = new ProjectTiles(cx);
    this.selection = new AttentionSelection;
    this.bodies = new ShownBodies;
    this.selectedAutomation = null;
    this.hovered = null;
    this.opened = new Set;
    this.names = new Map;
    if (checking4())
      return;
    cx.spawn(async (task) => {
      for (;; ) {
        await asks.changed();
        task.notify();
      }
    });
  }
  close() {
    this.inputs.release();
    this.card.release();
  }
  leave() {
    if (!this.on)
      return;
    this.on = false;
    this.selection.leave();
    this.see(null);
    this.inputs.release();
    asks.questions.retry();
  }
  see(closed) {
    if (this.seen !== null && this.seen !== closed) {
      asks.forget(this.seen);
      if (this.selection.selected === this.seen)
        this.selection.selected = null;
    }
    this.seen = closed;
  }
  nameOf(group, ref) {
    const running = runningName(group, ref);
    const key = sessionKey(ref);
    if (running !== null || checking4() || this.names.has(key))
      return running ?? this.names.get(key) ?? null;
    this.names.set(key, null);
    this.cx.spawn(async (task) => {
      const session = await linkedSession(ref).catch(() => {
        return;
      });
      if (!session)
        return;
      this.names.set(key, titleOf(session));
      task.notify();
    });
    return null;
  }
  step(step, automation, cx) {
    const key = `${automation.environmentId}:${automation.automationId}`;
    if (this.busy.has(key))
      return;
    this.busy.add(key);
    cx.notify();
    this.cx.spawn(async (task) => {
      await stepAutomation(step, automation).catch(() => {
        notify2({ title: `Couldn't ${STEP_VERB.get(step)} ${automation.name}`, level: "error" });
      });
      this.busy.delete(key);
      task.notify();
    });
  }
  uiOf(item) {
    if (item.ui?.type !== "a2ui" || checking4())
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
  send(item, message, cx) {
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
        asks.redraw();
      } catch {
        asks.busy.delete(key);
        asks.redraw();
        notify2({
          title: `Couldn't ${message === null ? "resolve" : "answer"} ${oneLine(item.summary)}`,
          level: "error"
        });
      }
    };
    this.cx.spawn(sending, { owner: null });
  }
  answer(draft, payload, cx) {
    const sending = async () => {
      await draft.send(payload, answerSession);
      asks.redraw();
    };
    this.cx.spawn(sending, { owner: null });
    cx.notify();
  }
  quiet(t, text) {
    return readable("hub-quiet", text).py(24).text_size(BODY).text_color(t.muted);
  }
  issueOfItem(item, disconnected) {
    if (item.issueId === null || checking4())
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
  listRow(t, state, item, on, closed = false) {
    const disconnected = isDisconnected(state, item.environmentId);
    const machine = environmentPlace(state, item.environmentId).label;
    const key = askKey(item);
    const busy = asks.busy.has(key);
    const facts = [
      ...closed ? ["Closed elsewhere"] : [],
      ...disconnected ? ["disconnected"] : [],
      ..."agent" in item ? [item.agent.session.title] : asksForm(item) ? ["Form"] : [],
      ago(item.updatedAt, Date.now()),
      ...machine === null ? [] : [machine]
    ];
    const resolve = closed || "agent" in item ? null : item;
    return button(`attention-${key}`, controlName("Show", item.summary)).flex_row().items_start().gap(INLINE_GAP).px(CARD_INSET_X).py(LIST_ROW_Y).rounded(RADIUS).when(on, (el) => el.bg(t.selected)).when(!on, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover))).on_hover((hovered, cx) => {
      this.hovered = hovered ? key : this.hovered === key ? null : this.hovered;
      cx.notify();
    }).on_click((_e, cx) => {
      this.selection.selected = key;
      if ("agent" in item)
        asks.questions.retry(item.agent.session);
      cx.notify();
    }).child(v_flex9().flex_1().min_w(0).gap(INLINE_GAP_TIGHT).child(div11().max_h(LIST_TITLE_MAX).overflow_hidden().text_size(BODY).text_color(disconnected ? t.muted : t.foreground).child(oneLine(item.summary))).child(div11().truncate().text_size(META).text_color(t.muted).child(facts.join(" · ")))).when(resolve && (on || this.hovered === key) && !busy && !disconnected, (el) => el.child(dismissOrResolveButton(t, resolve, (cx) => this.send(resolve, null, cx))));
  }
  sectionList(t, sections, row) {
    return v_flex9().w_full().gap(SECTION_GAP).children(sections.map((section) => v_flex9().gap(2).child(h_flex10().gap(INLINE_GAP).items_center().px(INLINE_GAP_TIGHT).pb(INLINE_GAP_TIGHT).when(section.group !== null, (el) => el.child(this.tiles.tile(section.group, null, t.background))).child(div11().flex_1().min_w(0).truncate().text_size(META).font_medium().text_color(t.muted).child(section.group ? fullName(section.group) : "Unknown project")).child(div11().text_size(META).text_color(t.muted).child(String(section.items.length)))).children(section.items.map(row))));
  }
  linkedAsker({ environmentId, sessionId }, disconnected) {
    if (sessionId === null || checking4())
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
  askDetail(t, state, group, item, closed) {
    const disconnected = isDisconnected(state, item.environmentId);
    const key = askKey(item);
    const { context: live, canAnswer, target } = answerFor(group, item, disconnected);
    const shown = closed || disconnected ? asks.uis.get(key) : canAnswer ? this.uiOf(item) : null;
    return askDetail(t, state, {
      group,
      tile: group === null ? null : this.tiles.tile(group, null, t.background),
      item,
      closed,
      issue: this.issueOfItem(item, disconnected),
      context: live ?? (canAnswer ? this.linkedAsker(item, disconnected) : null),
      target,
      shown,
      sending: asks.busy.has(key),
      isBeside: false,
      bodies: this.bodies,
      inputs: this.inputs,
      retry: (cx) => {
        asks.uis.delete(key);
        cx.notify();
      },
      send: (message, cx) => this.send(item, message, cx)
    });
  }
  detail(t, state, group, item, closed) {
    const key = askKey(item);
    if ("agent" in item) {
      const draft = asks.questions.drafts.get(key);
      return agentDetail(t, group, item, draft, closed, asks.questions.status(state, item.agent.session), false, this.bodies, this.inputs, (d, payload, cx) => this.answer(d, payload, cx)).track_focus(this.card);
    }
    return this.askDetail(t, state, group, item, closed).track_focus(this.card);
  }
  attention(t, data, state, groups) {
    const open = asks.questions.rows(state, data, this.cx, () => true);
    asks.unlisted(open);
    const sections = groupByProject(open, groups);
    const items = sections.flatMap((section) => section.items);
    const chosen = this.selection.follow(items, (key) => asks.filled(key), (item) => asks.isClosed(state, item));
    const { closed } = this.selection;
    this.see(chosen && closed ? askKey(chosen) : null);
    if (!chosen)
      return [this.quiet(t, "Nothing needs you right now.")];
    return [
      h_flex10().w_full().flex_1().min_h(0).items_start().gap(INLINE_GAP).child(v_flex9().id("attention-list").w(LIST_WIDTH).flex_none().h_full().overflow_y_scroll().child(this.sectionList(t, sections, (item) => this.listRow(t, state, item, askKey(item) === this.selection.selected)).pb(NOTIFICATION_SPACE))).child(h_flex10().flex_1().min_w(0).h_full().items_start().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(this.detail(t, state, projectFinder(groups)(chosen), chosen, closed)))
    ];
  }
  automation(t, data, state, groups) {
    if (data.automations.length === 0)
      return [this.quiet(t, "No automations yet. Agents create them with vibest automation.")];
    const now = Date.now();
    const projectOf = projectFinder(groups);
    const chosen = data.automations.find((item) => autoKey(item) === this.selectedAutomation) ?? null;
    const chosenGroup = chosen && projectOf(chosen);
    return [
      h_flex10().w_full().flex_1().min_h(0).items_start().gap(INLINE_GAP).child(v_flex9().id("automation-list").when(chosen === null, (el) => el.flex_1().min_w(0)).when(chosen !== null, (el) => el.w(LIST_WIDTH).flex_none()).h_full().overflow_y_scroll().pb(PAGE_X).child(v_flex9().w_full().gap(SECTION_GAP).children(automationSections(data.automations, now).map((section) => automationSection(t, section, this.opened.has(section.title), (cx) => {
        if (!this.opened.delete(section.title))
          this.opened.add(section.title);
        cx.notify();
      }, (item) => {
        const group = projectOf(item);
        const on = item === chosen;
        return automationRow(t, state, {
          automation: item,
          group,
          tile: group === null ? null : this.tiles.tile(group, null, t.background, undefined, PROJECT_TILE),
          on,
          now,
          choose: (cx) => {
            this.selectedAutomation = on ? null : autoKey(item);
            cx.notify();
          }
        });
      }))))).when(chosen !== null, (el) => el.child(v_flex9().id("automation-detail").on_mouse_down("left", (_e, cx) => cx.stop_propagation()).flex_1().min_w(0).h_full().overflow_y_scroll().pb(PAGE_X).child(autoDetail(t, state, {
        automation: chosen,
        group: chosenGroup,
        tile: chosenGroup && this.tiles.tile(chosenGroup, null, t.background, undefined, PROJECT_TILE),
        busy: this.busy.has(autoKey(chosen)),
        nameOf: (ref) => this.nameOf(chosenGroup, ref),
        step: (step, cx) => this.step(step, chosen, cx),
        close: (cx) => {
          this.selectedAutomation = null;
          cx.notify();
        }
      }).track_focus(this.card))))
    ];
  }
  content(t, page, data, state) {
    if (data === null)
      return [this.quiet(t, "Loading…")];
    const groups = projectGroups2(state);
    if (!checking4())
      this.tiles.find(groups);
    if (page === "attention")
      return this.attention(t, data, state, groups);
    return this.automation(t, data, state, groups);
  }
  render() {
    const t = themeColors();
    const page = hubPage();
    if (page === "attention")
      this.on = true;
    else
      this.leave();
    const copy = PAGE_COPY.get(page ?? "attention");
    const state = this.feed.state;
    const heading = div11().flex_1().min_w(0).truncate().text_size(TITLE).font_semibold().text_color(t.foreground).child(copy.title);
    const blurb = div11().flex_none().text_size(BODY).text_color(t.muted).child(copy.description);
    const body = h_flex10().flex_1().min_h(0).justify_center().px(PAGE_X).child(v_flex9().w_full().h_full().gap(SECTION_GAP * 2).when(page === "automation", (el) => el.child(blurb)).children(page ? this.content(t, page, hubData(), state) : []));
    const sidebarHidden = Boolean(findNode(liveLayout(), "sidebar")?.hidden);
    const inset = barInset(sidebarHidden);
    return v_flex9().size_full().child(h_flex10().flex_none().h(BAR_HEIGHT).pl(inset > 0 ? inset : PAGE_X).pr(EDGE).py(BAR_PAD).items_center().gap(INLINE_GAP * 2).when(sidebarHidden, (el) => el.child(showSidebarButton(t, "hub-toggle-sidebar"))).child(heading).when(Boolean(window4()?.buttons), (el) => el.child(iconButton(t, "hub-minimize", "minus", "Minimize window", () => run4("window.minimize"))).child(iconButton(t, "hub-maximize", "square", "Maximize window", () => run4("window.maximize"))).child(iconButton(t, "hub-close-window", "x", "Close window", () => run4("window.close"))))).child(body);
  }
}
export {
  Hub as default
};
