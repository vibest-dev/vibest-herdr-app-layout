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
var PULL_STATES = ["open", "draft", "merged", "closed"];
var PULL_LABELS = {
  open: "Open",
  draft: "Draft",
  merged: "Merged",
  closed: "Closed"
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
var lineLabel = (line) => {
  if (line === null)
    return CHANGED;
  return `${line.side === "old" ? "old " : ""}line ${line.number}`;
};
var unquoteGitPath = (raw) => raw.startsWith('"') && raw.endsWith('"') ? raw.slice(1, -1).replaceAll("\\\"", '"').replaceAll("\\\\", "\\") : raw;
var headerPath = (raw, prefix) => {
  const trimmed = (raw.split("\t")[0] ?? raw).trim();
  if (trimmed === "/dev/null")
    return null;
  const unquoted = unquoteGitPath(trimmed);
  return unquoted.startsWith(prefix) ? unquoted.slice(prefix.length) : unquoted;
};
var patchPath = (section) => {
  let oldPath = null;
  let newPath = null;
  let header = null;
  for (const line of section.split(`
`)) {
    if (line.startsWith("@@ "))
      break;
    if (line.startsWith("diff --git "))
      header = line.slice("diff --git ".length);
    else if (line.startsWith("--- "))
      oldPath = headerPath(line.slice(4), "a/");
    else if (line.startsWith("+++ "))
      newPath = headerPath(line.slice(4), "b/");
  }
  const found = newPath ?? oldPath;
  if (found !== null)
    return found;
  if (header === null)
    return null;
  const split = header.indexOf(" b/");
  if (split >= 0)
    return unquoteGitPath(header.slice(split + 3));
  const last = header.trim().split(/\s+/).at(-1);
  if (!last)
    return null;
  const unquoted = unquoteGitPath(last);
  return unquoted.startsWith("b/") ? unquoted.slice(2) : unquoted;
};
var splitFilePatches = (patch) => patch.split(/^(?=diff --git )/m).filter((section) => section.startsWith("diff --git ")).flatMap((section) => {
  const path = patchPath(section);
  return path === null ? [] : [{ path, section }];
});
var pullDiffLayout = (patch) => {
  const rows = [];
  const files = [];
  for (const { path, section } of splitFilePatches(patch)) {
    const lines = shownLines(hunkLines(section, /^Binary files /m.test(section)));
    rows.push({ kind: "file", text: path });
    const startRow = rows.length;
    rows.push(...diffRows(lines));
    files.push({ path, lines, startRow });
  }
  return { diff: diffOf(rows), files };
};
var pullLineAt = (files, rowIndex) => {
  for (const file of files) {
    if (rowIndex >= file.startRow && rowIndex < file.startRow + file.lines.length) {
      return { file, lineIndex: rowIndex - file.startRow };
    }
  }
  return null;
};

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
var commentOnDiff = (path, lines, index) => {
  const anchor = lineAnchorOn(null, path, lines, index);
  return anchor === null ? null : { id: 0, anchor, text: "", sent: null };
};
var commentPlaceInDiff = (comment, lines) => comment.anchor.kind === "line" ? uniqueLineIn(comment.anchor, lines, null) : null;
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
var pullReviewKey = (url) => {
  const pull = githubPull(url);
  return pull === null ? `pull\x00${url}` : `pull\x00${pull.repository}#${pull.number}`;
};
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
var defaultAgent = (group) => mainSession(group.tops) ?? group.tops[0] ?? group.sessions[0] ?? null;
var resolveReviewAgent = (sessions, chosenKey, fallback) => chosenKey !== null ? chosenAgent(sessions, chosenKey) : fallback;
var pullAgent = (group, branch, worker) => worker ?? (branch !== "" ? group.sessions.find((session) => session.branch === branch) ?? null : null) ?? defaultAgent(group);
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
var BLOCKERS = ["checks", "conflicts", "changes"];
var BLOCKER_LABELS = {
  checks: "Failing checks",
  conflicts: "Merge conflicts",
  changes: "Changes requested"
};
var PROGRESS_LABELS = {
  checksRunning: "Checks running",
  checksPassed: "Checks passed",
  notReviewed: "Not reviewed",
  approved: "Approved"
};
var isDone = (progress) => progress === "checksPassed" || progress === "approved";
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
var filtering = ({ query, states, blockers, agents }) => query.trim() !== "" || states.size + blockers.size + agents.size > 0;
var truncated = ({ loaded, total }) => loaded < total;
var groupCount = (state, shown, totals, filtered) => {
  const page = totals[connectionOf(state)];
  if (filtered || !truncated(page))
    return String(shown);
  return state === "open" || state === "draft" ? `${shown}+` : `${shown} of ${page.total}`;
};
var searchedNote = (totals) => {
  const cut = CONNECTIONS.flatMap((c) => truncated(totals[c]) ? [`${totals[c].loaded} ${c}`] : []);
  return cut.length ? `Only the newest ${cut.join(", ")} pull requests were searched.` : "";
};
var toggleFold = (folds, searching, state) => {
  const set = searching ? folds.search : folds.expanded;
  if (!set.delete(state))
    set.add(state);
};
var keepAvailable = (selected, available) => {
  for (const value of selected)
    if (!available.includes(value))
      selected.delete(value);
};
var matches = (row, { query, states, blockers, agents }) => {
  const text = query.trim().toLowerCase().replace(/^#/, "");
  return (!text || row.title.toLowerCase().includes(text) || String(row.number).startsWith(text)) && (!states.size || states.has(row.state)) && (!blockers.size || row.blockers.some((b) => blockers.has(b))) && (!agents.size || row.agent !== null && agents.has(row.agent));
};
var pullGroups = (list, filter, folds) => {
  const shown = list.rows.filter((row) => matches(row, filter)).sort((a, b) => b.updatedAt - a.updatedAt);
  const searching = filter.query.trim() !== "";
  const filtered = filtering(filter);
  return PULL_STATES.flatMap((state) => {
    const rows = shown.filter((row) => row.state === state);
    const folded = searching ? folds.search.has(state) : !folds.expanded.has(state);
    return rows.length ? [{ state, rows, count: groupCount(state, rows.length, list.totals, filtered), folded }] : [];
  });
};
var shownOf = (shown, total, noun) => shown < total ? `Showing the first ${shown} of ${total} ${noun}.` : "";
var pullAgents = (rows) => [...new Set(rows.flatMap((row) => row.agent === null ? [] : [row.agent]))].sort();
var countsDropped = (room, wide, counts) => {
  let dropped = 0;
  let left = wide;
  while (dropped < counts.length && left > room)
    left -= counts[dropped++];
  return dropped;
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
  return {
    next: pullNext(now, pull),
    follow: pullFollow(now, pull),
    isCrossRepository: now.pullRequest.isCrossRepository
  };
};
var isFollowed = (url, automations) => {
  const name = follows(url);
  return name !== null && automations.some((each) => each.status === "active" && each.name === name);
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
var withPullStates = (state, states) => {
  const update = (file) => {
    const next = file.pull ? states.get(file.path) : undefined;
    return file.pull && next && next !== file.pull.state ? { ...file, pull: { ...file.pull, state: next } } : file;
  };
  const files = state.files.map(update);
  const listPull = state.lists?.open?.prs;
  const nextListPull = listPull ? update(listPull) : undefined;
  const listChanged = nextListPull !== listPull;
  if (!listChanged && files.every((file, i) => file === state.files[i]))
    return state;
  const lists = listChanged && nextListPull ? { open: { ...state.lists?.open, prs: nextListPull }, hidden: state.lists?.hidden ?? [] } : state.lists;
  return {
    ...state,
    files,
    preview: state.preview && update(state.preview),
    active: isPanelTab(state.active) ? state.active : update(state.active),
    ...lists !== undefined && { lists }
  };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/index.ts
import { InputState, TextareaState, v_flex as v_flex7 } from "gpui-base";
import { View } from "gpui-kit";
import { checking as checking4, exec, nextCommand, openOverlay as openOverlay3, panes as panes4, settings as settings2 } from "herdr";

// packages/state/src/attention-links.ts
var PAGE_EXTS = new Set(["html", "htm"]);

// apps/vibest-herdr-app-layout/src/shared/attention-links-resolve.ts
var FIND_CONFINED_SCRIPT = [
  `export LC_ALL=C; set -f; nl='
'`,
  'real_dir() { (cd -P -- "$1" 2>/dev/null && pwd -P); }',
  `real_path() { p=$1; i=0; while [ $i -lt 40 ]; do i=$((i + 1)); case $p in -*) p="./$p" ;; esac; d=$(dirname -- "$p"); b=$(basename -- "$p"); if [ "$b" = "/" ] || [ "$b" = "." ] || [ "$b" = ".." ]; then real_dir "$p"; return $?; fi; rd=$(real_dir "$d") || return 1; case $rd in /) p="/$b" ;; *) p="$rd/$b" ;; esac; if [ -L "$p" ]; then t=$(readlink "$p") || return 1; case $t in /*) p=$t ;; *) p="$rd/$t" ;; esac; else printf '%s\\n' "$p"; return 0; fi; done; return 1; }`,
  'roots=""; while [ $# -gt 0 ]; do a=$1; shift; [ "$a" = "--" ] && break; r=$(real_dir "$a") || continue; roots="${roots}${r}${nl}"; done',
  'inside() { old_ifs=$IFS; IFS=$nl; for r in $roots; do IFS=$old_ifs; case $r in /) case $1 in /*) [ "$1" != "/" ] && return 0 ;; esac ;; *) case $1 in "${r%/}/"*) return 0 ;; esac ;; esac; done; IFS=$old_ifs; return 1; }',
  `n=0; for path do n=$((n + 1)); rp=$(real_path "$path") || continue; inside "$rp" || continue; if [ -d "$rp" ]; then kind=folder; elif [ -f "$rp" ]; then kind=file; else continue; fi; printf '%s\\0%s\\0%s' "$n" "$kind" "$rp"; exit 0; done; exit 3`
].join(`
`);
var exactMember = (group, environmentId, projectId) => group.members.find((member) => member.environmentId === environmentId && member.project.project.projectId === projectId);
var memberWorktreePlace = (group, environmentId, projectId) => {
  const member = exactMember(group, environmentId, projectId);
  return member ? placeForMember(group, member) : null;
};
var unavailableFolderReason = (state, environmentId) => {
  const down = environmentId !== undefined ? environmentDown(state, environmentId) : null;
  if (down !== null)
    return down;
  const invited = state.environments.find((each) => each.environmentId === environmentId && each.target.type === "iroh");
  return invited ? `Files are read over SSH; ${invited.name} has none` : "Folder unavailable";
};

// apps/vibest-herdr-app-layout/src/shared/beside.ts
import { h_resizable, resizable_panel } from "gpui-base";
import { div as div3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/beside-bounds.ts
var NARROW_LIST = 720;
var LIST_MIN = 176;
var LIST_MAX = 420;
var LIST_DEFAULT = 320;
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
import { h_flex as h_flex2 } from "gpui-base";
import { svg as svg2 } from "gpui-kit";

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
var tabItem = (id, name, selected) => Tab.new(id).accessibility_label(name).selected(selected).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);
var oneLine = (text) => div().min_w(0).truncate().child(text);
var readableLine = (id, text, name = text) => button(id, name).role("label").tab_stop(false).min_w(0).child(oneLine(text));

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/chosen-color.ts
var DESTRUCTIVE_LIGHT = "#c10007";
var DESTRUCTIVE_DARK = "#ff6467";
var DESTRUCTIVE_FILL_LIGHT = "#fb2c36";
var DESTRUCTIVE_FILL_DARK = "#fb414a";
var WARNING_ICON = "#fe9a00";
var SUCCESS_ICON = "#00bc7d";
var PRESSED_LIGHT = "#00000010";
var PRESSED_DARK = "#ffffff0d";
var TINT_LIGHT_ALPHA = "14";
var TINT_DARK_ALPHA = "29";
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var chosenColor = (background, selected, light) => {
  if (selected.toLowerCase() !== background.toLowerCase())
    return selected;
  return light ? "#0000000f" : "#ffffff14";
};
var destructiveColor = (t) => isLight(t) ? DESTRUCTIVE_LIGHT : DESTRUCTIVE_DARK;
var destructiveFill = (t) => isLight(t) ? DESTRUCTIVE_FILL_LIGHT : DESTRUCTIVE_FILL_DARK;
var warningIconColor = () => WARNING_ICON;
var successIconColor = () => SUCCESS_ICON;
var pressedColor = (t) => isLight(t) ? PRESSED_LIGHT : PRESSED_DARK;
var withAlphaHex = (hex, alpha) => {
  const body = hex.startsWith("#") ? hex.slice(1, 7) : hex.slice(0, 6);
  return `#${body}${alpha}`;
};
var tintBg = (t, hex) => withAlphaHex(hex, isLight(t) ? TINT_LIGHT_ALPHA : TINT_DARK_ALPHA);
var pullToneColor = (t, state) => ({ open: t.done, draft: t.muted, merged: t.ansi5, closed: destructiveColor(t) })[state];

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
var CARD_INSET_Y = 6;
var CONTROL_INSET_X = 8;
var BUTTON_SM_PAD_X = 10;
var TAG_INSET_X = 4;
var SECTION_GAP = 8;
var CARD_STACK_GAP = 4;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var BUTTON_SM_HEIGHT = 28;
var BUTTON_ICON_XS = 24;
var BUTTON_ICON_SM = 28;
var MENU_ROW_H = 28;
var MENU_PAD = 4;
var HEADING_HEIGHT = 28;
var TOOLBAR_HEIGHT = 36;
var CARD_ROW_HEIGHT = 36;
var TAG_HEIGHT = 18;
var DIALOG_WIDTH = 512;
var DIALOG_FOOTER_RADIUS = RADIUS - 1;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};
var hoverFill = (t) => t.border.length === 7 ? `${t.border}80` : t.border;
var cardTab = (t, el, on) => el.rounded(RADIUS).when(on, (s) => s.bg(t.selected).text_color(t.foreground)).when(!on, (s) => s.text_color(t.muted).hover((h) => h.bg(t.hover).text_color(t.foreground)));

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
var PULL_THINGS = {
  open: "pull-request-open",
  draft: "pull-request-draft",
  merged: "pull-request-merged",
  closed: "pull-request-closed"
};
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
var pullTile = (state, size) => thingTile(PULL_THINGS[state], size);

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var HIT_BOX = BUTTON_ICON_SM;
var CHROME_ICON = 16;
var INLINE_ICON = 14;
var BADGE_ICON = 12;
var icon = (name) => `mods/vibest-sidebar/${name}.svg`;
var makeIconButton = (t, id, name, label, action, size, radius, glyph, on) => button(id, label).size(size).flex_none().flex().items_center().justify_center().rounded(radius).when(on, (el) => el.bg(pressedColor(t))).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(glyph));
var iconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_SM, CARD_RADIUS, CHROME_ICON, on);
var inlineIconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_XS, RADIUS, INLINE_ICON, on);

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
var listBackPanel = (tab, key) => setPanel(listBack(readPanel(key), tab), key);
var toggleListPanel = (tab, key) => setPanel(toggleList(readPanel(key), tab), key);
var showPanelFile = (file, keep = false, key) => showItem(file, keep, key);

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

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_SIZE = 14;
var HERDR_TERMINAL_FONT = "JetBrains Mono";
var terminalFont = () => String(settings().font ?? "");
var monoFont = () => terminalFont() || HERDR_TERMINAL_FONT;
var terminalFontSize = () => Number(settings().font_size ?? HERDR_TERMINAL_SIZE);
var TITLE = 16;
var BODY = 14;
var META = 12;
var BODY_LINE = "20px";
var META_LINE = "16px";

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

// apps/vibest-herdr-app-layout/src/shared/pull-comments.ts
import { checking as checking3, notify as notify3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/comments-ui.ts
import { h_flex as h_flex4, Textarea, v_flex as v_flex3 } from "gpui-base";
import { div as div6, svg as svg4 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex3, v_flex } from "gpui-base";
import { div as div4, svg as svg3 } from "gpui-kit";
var iconPlace = (sign) => h_flex3().w(CHROME_ICON).flex_none().items_center().justify_center().child(sign);
var chevron = (shown) => svg3(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();
var countedLabel = (t, label, count) => h_flex3().gap(INLINE_GAP_TIGHT).items_center().child(div4().text_size(META).font_medium().text_color(t.muted).child(label)).child(div4().text_size(META).text_color(t.muted).child(count));
var centeredWords = (id, words) => button(id, words).role("label").tab_stop(false).w_full().justify_center().child(div4().w_full().whitespace_normal().text_center().child(words));
var emptyState2 = (t, id, title, description = "", action = null) => v_flex().id(id).size_full().flex_1().items_center().justify_center().gap(INLINE_GAP).px(16).child(centeredWords(`${id}-title`, title).text_size(TITLE).font_semibold().text_color(t.foreground)).when(description !== "", (el) => el.child(centeredWords(`${id}-help`, description).text_size(BODY).text_color(t.muted))).when(action !== null, (el) => el.child(div4().pt(4).child(action)));
var tintedBadge = (t, tone, label, lead = null, trail = null) => h_flex3().flex_none().h(TAG_HEIGHT).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded(MENU_ITEM_RADIUS).bg(tintBg(t, tone)).text_size(META).font_medium().text_color(tone).when(lead !== null, (el) => el.child(lead)).child(label).when(trail !== null, (el) => el.child(trail));
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).items_center().justify_center().rounded(CARD_RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(BODY).line_height(BODY_LINE).font_medium().text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.hover))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/menu.ts
import { Popover, v_flex as v_flex2 } from "gpui-base";
import { div as div5 } from "gpui-kit";
var POPOVER_MAX_H = 420;
var menuSurface = (t, el) => el.role("menu").bg(t.popover).p(MENU_PAD).text_size(BODY);
var menuBox = (t, el) => menuSurface(t, el).rounded(CARD_RADIUS).border(1).border_color(t.border).shadow_lg();
var menuItem = (el) => el.h(MENU_ROW_H).px(CONTROL_INSET_X).gap(INLINE_GAP).rounded(MENU_ITEM_RADIUS).items_center();
var menuRow = (t, id, name, active, enabled, subject) => menuItem(button(id, name, subject)).role("menu_item").disabled(!enabled).flex_none().text_color(enabled ? t.foreground : t.dim).when(active, (el) => el.bg(t.hover)).when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)));
var menuLabel = (text) => div5().flex_1().min_w(0).truncate().child(text);
var describedMenuRow = (t, row, label, description) => row.v_flex().items_stretch().h_auto().py(INLINE_GAP_TIGHT).gap(0).child(div5().child(label)).child(div5().whitespace_normal().text_size(META).line_height(META_LINE).text_color(t.muted).child(description));
var menuPopover = (t, id, open, onOpenChange, trigger, width, items, anchor = "top_left") => Popover.new(id).anchor(anchor).open(open).on_open_change(onOpenChange).trigger(trigger).when(open, (el) => el.content(menuBox(t, v_flex2().id(`${id}-menu`).w(width).max_h(POPOVER_MAX_H).overflow_y_scroll()).children(items)));

// apps/vibest-herdr-app-layout/src/shared/comments-ui.ts
var LIST_MAX_H = 240;
var AGENT_MAX_W = 240;
var AGENT_MENU_W = 240;
var CHANGED_QUOTE_MAX_H = 100;
var textBox = (t, state, name) => div6().flex_1().min_w(0).px(12).py(INLINE_GAP_TIGHT).rounded(CARD_RADIUS).border_1().border_color(t.input).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(Textarea.new(state).accessibility_label(name).w_full().border_0().bg(CLEAR).text_size(BODY).text_color(t.foreground));
var changedQuote = (t, comment, place) => {
  if (place !== null)
    return null;
  const inner = comment.anchor.kind === "line" || comment.anchor.kind === "text-lines" ? v_flex3().w_full().children(comment.anchor.marked.split(`
`).map((line) => div6().w_full().truncate().font_family(monoFont()).text_size(META).text_color(t.muted).child(line === "" ? " " : line))) : div6().w_full().pl(INLINE_GAP).border_l(2).border_color(t.border).whitespace_normal().text_size(META).text_color(t.muted).child(comment.anchor.quote);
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
  const body = button(`shown-note-${comment.id}`, comment.text).role("label").tab_stop(false).w_full().min_w(0).text_size(BODY).text_color(t.foreground).child(div6().flex_1().min_w(0).whitespace_normal().child(comment.text));
  return v_flex3().w_full().p(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).bg(t.raised).child(head).when(quote !== null, (el) => el.child(quote)).child(body);
};
var listedCommentCard = (t, { comment, place }, ui) => {
  const location = commentLocationLabel(comment, place, true);
  const sent = !isUnsent(comment);
  const quote = changedQuote(t, comment, place);
  const head = h_flex4().w_full().gap(INLINE_GAP_TIGHT).items_center().child(oneLine(location).id(`listed-lines-${comment.id}`).flex_1().min_w(0).text_size(META).text_color(t.muted)).when(sent, (el) => el.child(readable(`listed-sent-${comment.id}`, "Sent").text_size(META).text_color(t.muted))).child(inlineIconButton(t, `listed-edit-${comment.id}`, "square-pen", "Edit", (cx) => ui.edit(comment.id, cx)).tooltip("Edit")).child(inlineIconButton(t, `listed-remove-${comment.id}`, "x", "Remove", (cx) => ui.remove(comment.id, cx)).tooltip("Remove"));
  const body = div6().w_full().whitespace_normal().text_size(BODY).text_color(t.foreground).child(comment.text);
  return button(`listed-comment-${comment.id}`, `${location}: ${comment.text}`).v_flex().items_stretch().cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => ui.open(comment, cx)).w_full().p(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).bg(t.raised).child(head).when(quote !== null, (el) => el.child(quote)).child(body);
};
var agentPicker = (t, ui) => {
  const parts = ui.agent ? [ui.agent.name, ui.agent.machine].filter(Boolean) : ["Choose an agent"];
  const shown = parts.join(" · ");
  const accessible = `Send to: ${parts.join(", ")}`;
  const hasOptions = ui.agentOptions.length > 0;
  const trigger = button("comments-agent", accessible).h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).gap(INLINE_GAP_TIGHT).items_center().rounded(CARD_RADIUS).max_w(AGENT_MAX_W).min_w(0).text_size(BODY).text_color(t.muted).when(hasOptions, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover).text_color(t.foreground)).on_click((_e, cx) => ui.setAgentsOpen(!ui.agentsOpen, cx))).child(div6().flex_initial().min_w(0).truncate().child(shown)).when(hasOptions, (el) => el.child(svg4(icon("chevron-down")).size(INLINE_ICON).flex_none().text_color(t.dim)));
  if (!hasOptions)
    return trigger;
  const items = ui.agentOptions.map((option) => {
    const row = menuRow(t, `agent-${option.key}`, option.name, option.chosen, true).on_click((_e, cx) => {
      ui.setAgentsOpen(false, cx);
      ui.chooseAgent(option.key, cx);
    }).child(iconPlace(thingTile(harnessVisual(option.harness, []).icon, TILE_SM)));
    const content = option.hint === null ? row.child(menuLabel(option.name)) : row.child(describedMenuRow(t, div6().flex_1().min_w(0), option.name, option.hint));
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
  return h_flex4().w_full().gap(INLINE_GAP).items_center().child(button("comments-count", label).flex_none().h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).gap(INLINE_GAP_TIGHT).items_center().rounded(CARD_RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => ui.unfold(cx)).child(chevron(ui.unfolded).text_color(t.muted)).child(div6().text_size(BODY).font_medium().child(label))).child(div6().flex_1().min_w(0)).child(agentPicker(t, ui)).child(actionPill(t, "comments-send", "Send", "Send", true, disabled, ui.send));
};
var diffLinesUi = (t, marks, press) => ({
  marked: marks.marked,
  notesFor: (index) => (marks.notes.get(index) ?? []).map((item) => inlineCommentCard(t, item)),
  press
});
var hasComments = (ui) => ui.showEditorInBar && ui.writing !== null || ui.comments.length > 0;
var commentsView = (t, ui) => v_flex3().id("comments-bar").w_full().gap(INLINE_GAP_TIGHT).when(ui.showEditorInBar && ui.writing !== null, (el) => el.child(commentEditor(t, ui, ui.writing))).when(ui.comments.length > 0 && ui.unfolded, (el) => el.child(list(t, ui))).when(ui.comments.length > 0, (el) => el.child(bar(t, ui)));

// apps/vibest-herdr-app-layout/src/shared/send-comments.ts
var sendPullComments = async (pull, comments, readDiff, fallback, send) => {
  const raw = await readDiff().catch(() => null);
  const layout = raw === null ? null : pullDiffLayout(raw);
  const files = layout ? layout.files : fallback;
  const placed = comments.map((comment) => {
    if (comment.anchor.kind !== "line")
      return { comment, place: null };
    const { path } = comment.anchor;
    const file = files.find((each) => each.path === path);
    return { comment, place: file ? commentPlaceInDiff(comment, file.lines) : null };
  });
  try {
    await send(commentsMessage({ kind: "pull", ...pull }, placed), layout);
    return null;
  } catch {
    return "Couldn't send the comments";
  }
};

// apps/vibest-herdr-app-layout/src/shared/pull-comments.ts
var READING_PATCH = { reading: true, diff: null, files: [] };
var loadPullPatch = (cx, github, place, repository, number, page) => {
  if (page.patch !== null || checking3())
    return;
  page.patch = READING_PATCH;
  cx.spawn(async (task) => {
    const raw = await github.diff(place, repository, number).catch(() => "");
    const layout = pullDiffLayout(raw);
    page.patch = {
      reading: false,
      diff: layout.diff.rows.length > 0 ? layout.diff : null,
      files: layout.files
    };
    task.notify();
  });
};
var placeInFiles = (comment, files, loaded) => {
  const { anchor } = comment;
  if (anchor.kind !== "line")
    return null;
  if (!loaded)
    return { kind: "line", group: null, line: anchor.line, row: -1 };
  const targetPath = anchor.path;
  const file = files.find((each) => each.path === targetPath);
  return file ? commentPlaceInDiff(comment, file.lines) : null;
};
var flatRowOf = (comment, files) => {
  const { anchor } = comment;
  if (anchor.kind !== "line")
    return null;
  const targetPath = anchor.path;
  const file = files.find((each) => each.path === targetPath);
  if (!file)
    return null;
  const place = commentPlaceInDiff(comment, file.lines);
  return place === null ? null : { row: file.startRow + place.row, place };
};
var pullReviewUi = (options) => {
  const { t, cx, state, group, detail, url, repository, github, place, page, reviews, fallbackAgent, openSessionKey } = options;
  if (detail === null)
    return { comments: null, lines: undefined };
  const reviewKey = pullReviewKey(url);
  reviews.show(reviewKey);
  const loaded = page.patch !== null && !page.patch.reading;
  const files = loaded ? page.patch.files : [];
  const comments = reviews.ui({
    state,
    sessions: group?.sessions ?? [],
    fallbackAgent,
    openSessionKey,
    placeOf: (comment) => placeInFiles(comment, files, loaded),
    showEditorInBar: true,
    onOpen: (_comment, clickCx) => {
      page.section = "changes";
      options.onShowChanges?.();
      clickCx.notify();
    },
    onEdit: (id, clickCx) => {
      page.section = "changes";
      options.onShowChanges?.();
      reviews.edit(id);
      clickCx.notify();
    },
    onSend: (agent, clickCx) => {
      if (!group || reviews.sending || reviews.review.writing !== null)
        return;
      const went = unsentComments(reviews.review);
      if (went.length === 0)
        return;
      reviews.sending = true;
      cx.spawn(async (task) => {
        const refused = await sendPullComments({ number: detail.number, title: detail.title, head: detail.head }, went, () => github.diff(place, repository, detail.number), files, async (message, fresh) => {
          if (fresh !== null) {
            page.patch = {
              reading: false,
              diff: fresh.diff.rows.length > 0 ? fresh.diff : null,
              files: fresh.files
            };
          }
          await sendMessage(agent.session, message);
          reviews.sent(reviewKey, went);
          showSession(agent, group);
        });
        if (refused !== null)
          notify3({ title: refused, level: "error" });
        reviews.sending = false;
        task.notify();
      });
      clickCx.notify();
    },
    ...options.now !== undefined && { now: options.now }
  });
  if (page.section !== "changes" || !loaded || page.patch?.diff === null)
    return { comments, lines: undefined };
  const rowOf = (comment) => flatRowOf(comment, files);
  const createAt = (index) => {
    const at = pullLineAt(files, index);
    return at === null ? null : commentOnDiff(at.file.path, at.file.lines, at.lineIndex);
  };
  const lines = diffLinesUi(t, reviews.lineMarks(rowOf), (index, clickCx) => {
    if (reviews.pressLine(index, { rowOf, createAt }))
      clickCx.notify();
  });
  return { comments, lines };
};

// apps/vibest-herdr-app-layout/src/shared/pull-view.ts
import { h_flex as h_flex8, HoverCard, TextView, v_flex as v_flex5 } from "gpui-base";
import { div as div10, svg as svg6 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/changed-file.ts
import { h_flex as h_flex5 } from "gpui-base";
import { div as div7 } from "gpui-kit";
var lineCounts = (t, el, add, del) => el.when(add > 0, (row) => row.child(div7().flex_none().text_size(META).text_color(t.done).child(`+${add}`))).when(del > 0, (row) => row.child(div7().flex_none().text_size(META).text_color(destructiveColor(t)).child(`−${del}`)));

// apps/vibest-herdr-app-layout/src/shared/diff-view.ts
import { h_flex as h_flex6, Scrollbar, v_flex as v_flex4 } from "gpui-base";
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
  return div8().flex_1().min_h(0).w_full().relative().child(lines ? rows.on_item_click((key, cx) => lines.press(Number(key), cx)) : rows).child(Scrollbar.vertical(id).absolute().inset_0());
};

// apps/vibest-herdr-app-layout/src/shared/pull-chrome.ts
import { h_flex as h_flex7 } from "gpui-base";
import { div as div9, svg as svg5 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/panel-icons.ts
var PULL_ICONS = {
  open: "pull-request",
  draft: "pull-request-draft",
  merged: "git-merge",
  closed: "pull-request-closed"
};

// apps/vibest-herdr-app-layout/src/shared/pull-chrome.ts
var pullIcon = (t, state, size = INLINE_ICON) => svg5(icon(PULL_ICONS[state])).size(size).flex_none().text_color(pullToneColor(t, state));
var lineCounts2 = (t, additions, deletions) => h_flex7().flex_none().gap(INLINE_GAP).text_size(META).child(div9().text_color(t.done).child(`+${additions}`)).child(div9().text_color(destructiveColor(t)).child(`−${deletions}`));

// apps/vibest-herdr-app-layout/src/shared/pull-view.ts
var CARD_DELAY = 300;
var HEADER_START_MIN = 420;
var copy = (t, id, label, text, color = t.muted) => button(id, controlName("Copy", label)).flex_none().min_w(0).px(INLINE_GAP_TIGHT).rounded(RADIUS).text_color(color).cursor_pointer().hover((el) => el.bg(t.hover).text_color(t.foreground)).tooltip("Copy " + label).on_click((_, cx) => cx.write_to_clipboard(text)).child(div10().truncate().child(text));
var partial = (t, id, text) => (el) => text ? el.child(readable(id, text).px(CONTROL_INSET_X).text_size(BODY).text_color(t.muted)) : el;
var fileRows = (t, detail, id) => detail.files.map((file) => lineCounts(t, h_flex8().id(`${id}-${file.path}`).w_full().min_w(0).h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().tooltip(file.path).child(iconPlace(svg6(icon("file-text")).size(INLINE_ICON).flex_none().text_color(t.muted))).child(div10().flex_1().min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(file.path)), file.additions, file.deletions));
var changedFilesCard = (t, detail) => v_flex5().w(320).max_h(320).p(PANEL_INSET).rounded(RADIUS).border_1().border_color(t.border).shadow_md().bg(t.popover).text_size(BODY).child(readable("pull-files-title", "Changed Files").px(CONTROL_INSET_X).py(CARD_INSET_Y).text_size(META).font_medium().text_color(t.muted)).child(v_flex5().id("pull-files-card").min_h(0).overflow_y_scrollbar().children(fileRows(t, detail, "pull-card-file"))).map(partial(t, "pull-card-more", shownOf(detail.files.length, detail.fileCount, "files")));
var sectionTab = (t, ui, section, label, extra) => tabItem("pull-section-" + section, label, ui.section === section).flex_none().on_click((_, cx) => ui.select(section, cx)).child(h_flex8().h(HEADING_HEIGHT).px(INLINE_GAP_TIGHT).gap(INLINE_GAP_TIGHT).items_center().text_size(BODY).font_medium().map((el) => cardTab(t, el, ui.section === section)).cursor_pointer().child(label).when(!!extra, (el) => el.child(extra)));
var SECTIONS = [
  { section: "description", label: "Description" },
  { section: "changes", label: "Changes" },
  { section: "commits", label: "Commits" },
  { section: "checks", label: "Checks" },
  { section: "reviews", label: "Reviews" }
];
var DROPPED_FIRST = ["commits", "reviews", "changes", "checks"];
var DIGIT_WIDTH2 = BODY * 0.6;
var LETTER_WIDTH = BODY * 0.52;
var countWords = (section, detail) => {
  if (section === "changes")
    return [`+${detail.additions}`, `-${detail.deletions}`];
  if (section === "commits")
    return [String(detail.commitCount)];
  if (section === "checks")
    return [`${detail.passed}/${detail.checkCount}`];
  return section === "reviews" && detail.reviewCount > 0 ? [String(detail.reviewCount)] : [];
};
var countWidth = (section, detail) => countWords(section, detail).reduce((width, words) => width + INLINE_GAP_TIGHT + words.length * DIGIT_WIDTH2, 0);
var sections = (t, ui, detail) => {
  const wide = SECTIONS.reduce((width, { section, label }) => width + INLINE_GAP_TIGHT * 2 + label.length * LETTER_WIDTH + countWidth(section, detail) + INLINE_GAP_TIGHT, 0);
  const dropped = DROPPED_FIRST.slice(0, countsDropped(Math.max(0, ui.width - 2 * PANEL_INSET), wide, DROPPED_FIRST.map((section) => countWidth(section, detail))));
  const counts = (section) => {
    const words = countWords(section, detail);
    if (words.length === 0 || dropped.includes(section))
      return;
    return section === "changes" ? lineCounts2(t, detail.additions, detail.deletions) : div10().text_size(META).text_color(t.muted).child(words.join(" "));
  };
  const tab = ({ section, label }) => {
    const el = sectionTab(t, ui, section, label, counts(section));
    return section === "changes" && ui.section !== "changes" && detail.files.length > 0 ? HoverCard.new("pull-changes-card").anchor("top_left").open_delay(CARD_DELAY).close_delay(0).trigger(el).content(changedFilesCard(t, detail)) : el;
  };
  return h_flex8().id("pull-sections").w_full().pl(CONTROL_INSET_X).flex_none().gap(INLINE_GAP_TIGHT).items_center().overflow_x_scroll().children(SECTIONS.map(tab));
};
var markdown = (id, text) => TextView.markdown(id, text).selectable(true).on_link_click((url, cx) => cx.open_url(url));
var listRow = (t, id) => h_flex8().id(id).min_w(0).min_h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center();
var empty = (t, text) => readable("pull-empty", text).px(CONTROL_INSET_X).text_color(t.muted);
var checkTone = (t, state) => ({ pass: successIconColor(), fail: destructiveFill(t), pending: warningIconColor() })[state];
var CHECK_ICONS = {
  pass: "check",
  fail: "x",
  pending: "minus"
};
var sectionNote = (section, detail) => {
  if (section === "changes")
    return shownOf(detail.files.length, detail.fileCount, "files");
  if (section === "commits")
    return shownOf(detail.commits.length, detail.commitCount, "commits");
  if (section === "checks")
    return shownOf(detail.checks.length, detail.checkCount, "checks");
  return section === "reviews" ? shownOf(detail.reviews.length, detail.reviewCount, "reviews") : "";
};
var sectionBody = (t, ui, detail) => {
  switch (ui.section) {
    case "description":
      return [
        detail.body.trim() ? div10().w_full().px(CONTROL_INSET_X).child(markdown("pull-body", detail.body)) : empty(t, "No description provided.")
      ];
    case "changes":
      if (ui.patch.reading)
        return [empty(t, "Loading changes…")];
      return detail.files.length ? [empty(t, "Cannot preview this diff"), ...fileRows(t, detail, "pull-file")] : [empty(t, "No changed files.")];
    case "commits":
      return detail.commits.length ? detail.commits.map((commit) => listRow(t, "pull-commit-" + commit.oid).child(div10().flex_none().font_family(monoFont()).text_size(META).text_color(t.muted).child(commit.oid)).child(div10().flex_1().min_w(0).truncate().text_color(t.foreground).child(commit.headline)).when(!!commit.author, (el) => el.child(div10().flex_none().text_size(META).text_color(t.muted).child(commit.author))).child(div10().flex_none().min_w(36).text_right().text_size(META).text_color(t.muted).child(relativeTime(commit.at, ui.now)))) : [empty(t, "No commits.")];
    case "checks":
      return detail.checks.length ? detail.checks.map((check, i) => listRow(t, "pull-check-" + i).child(iconPlace(svg6(icon(CHECK_ICONS[check.state])).size(INLINE_ICON).flex_none().text_color(checkTone(t, check.state)))).child(div10().flex_1().min_w(0).truncate().text_color(t.foreground).child(check.name))) : [empty(t, "No checks.")];
    case "reviews":
      return detail.reviews.length ? detail.reviews.map((review, i) => v_flex5().id("pull-review-" + i).gap(INLINE_GAP_TIGHT).px(CONTROL_INSET_X).py(CARD_INSET_Y).child(h_flex8().gap(INLINE_GAP).items_center().child(div10().font_medium().text_color(t.foreground).child(review.author ?? "ghost")).child(div10().text_size(META).text_color(t.muted).child(review.state)).child(div10().text_size(META).text_color(t.muted).child(relativeTime(review.at, ui.now)))).when(!!review.body.trim(), (el) => el.child(markdown("pull-review-body-" + i, review.body)))) : [empty(t, "No reviews yet.")];
  }
};
var sectionPart = (t, ui, detail) => ui.section === "changes" && ui.patch.diff !== null ? diffView(t, `pull-diff-${ui.url}`, ui.patch.diff, ui.lines) : v_flex5().id("pull-section-body").flex_1().min_h(0).overflow_y_scrollbar().children(sectionBody(t, ui, detail)).map(partial(t, "pull-more", sectionNote(ui.section, detail)));
var stepPart = (t, id, step, primary) => step.note ? readable(id, step.label).text_color(t.muted) : actionPill(t, id, step.label, step.label, primary, !step.press, (cx) => step.press?.(cx));
var stepLine = (t, ui, startButton) => v_flex5().flex_none().px(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).child(h_flex8().min_h(HEADING_HEIGHT).flex_wrap().gap(INLINE_GAP).items_center().when(ui.step !== null, (el) => el.child(stepPart(t, "pull-next", ui.step, true))).when(ui.follow !== null, (el) => el.child(stepPart(t, "pull-follow", ui.follow, false))).when(startButton !== null, (el) => el.child(startButton))).when(ui.refused !== null, (el) => el.child(div10().id("pull-refused").w_full().whitespace_normal().text_size(META).text_color(destructiveColor(t)).child(ui.refused)));
var pullView = (t, ui) => {
  const { detail, startAgent } = ui;
  const state = detail?.state ?? ui.state;
  const color = pullToneColor(t, state);
  const startInHeader = Boolean(detail && startAgent) && ui.width >= HEADER_START_MIN;
  const startInSteps = Boolean(detail && startAgent) && !startInHeader;
  const startButton = startAgent === null ? null : actionPill(t, "pull-start-agent", "Start an agent", "Start an agent", false, false, startAgent);
  const header = h_flex8().flex_none().w_full().min_h(TOOLBAR_HEIGHT).pl(ui.edge?.kind === "back" ? 0 : CONTROL_INSET_X).flex_wrap().justify_between().gap(INLINE_GAP).items_center().child(h_flex8().flex_none().gap(INLINE_GAP).items_center().when(ui.edge?.kind === "back", (el) => el.child(backButton(t, "pull-back", (cx) => ui.edge?.kind === "back" && ui.edge.onBack(cx)))).child(tintedBadge(t, color, readable("pull-state", PULL_LABELS[state]), pullIcon(t, state, BADGE_ICON))).child(readable("pull-number", `#${ui.number}`).text_size(META).text_color(t.muted))).child(h_flex8().flex_none().gap(INLINE_GAP).items_center().when(startInHeader && startButton !== null, (el) => el.child(startButton)).child(h_flex8().flex_none().gap(INLINE_GAP_TIGHT).items_center().child(iconButton(t, "pull-copy-link", "files", "Copy link", (cx) => cx.write_to_clipboard(ui.url)).tooltip("Copy link")).child(iconButton(t, "pull-open", "external-link", "Open on GitHub", (cx) => cx.open_url(ui.url)).tooltip("Open on GitHub")).child(iconButton(t, "pull-refresh", "refresh-cw", "Refresh", ui.refresh).tooltip("Refresh")).when(ui.edge?.kind === "toggle", (el) => el.child(listToggleButton(t, "prs-toggle-list", ui.edge?.kind === "toggle" && ui.edge.shown, (cx) => ui.edge?.kind === "toggle" && ui.edge.onToggle(cx))))));
  const page = v_flex5().id(ui.edge === null ? "pull-kept" : "pull").size_full().min_h(0).px(PANEL_INSET).pb(PANEL_INSET).gap(SECTION_GAP).text_size(BODY).text_color(t.foreground).on_size_change((size, cx) => ui.resize(size.width, cx));
  if (!detail)
    return page.child(header).child(readable("pull-note", ui.notice || "Loading pull request…").px(CONTROL_INSET_X).text_color(t.muted));
  const head = v_flex5().flex_none().gap(INLINE_GAP_TIGHT).child(header).child(button("pull-title", detail.title).role("label").tab_stop(false).px(CONTROL_INSET_X).text_size(TITLE).font_semibold().child(div10().flex_1().min_w(0).whitespace_normal().child(detail.title))).child(h_flex8().flex_none().w_full().min_w(0).flex_wrap().px(CONTROL_INSET_X - INLINE_GAP_TIGHT).gap(INLINE_GAP_TIGHT).items_center().text_size(META).when(!!detail.author, (el) => el.child(copy(t, "pull-author", "author", detail.author))).child(copy(t, "pull-head", "head branch", detail.head)).child(div10().flex_none().text_color(t.muted).child("→")).child(copy(t, "pull-base", "base branch", detail.base)));
  return page.child(head).when(ui.step !== null || ui.follow !== null || startInSteps, (el) => el.child(stepLine(t, ui, startInSteps ? startButton : null))).when(!!ui.notice, (el) => el.child(readable("pull-note", ui.notice).px(CONTROL_INSET_X).text_size(BODY).text_color(t.muted))).child(sections(t, ui, detail)).child(sectionPart(t, ui, detail)).when(ui.comments !== null && hasComments(ui.comments), (el) => el.child(div10().flex_none().w_full().pt(INLINE_GAP_TIGHT).border_t(1).border_color(t.border).child(commentsView(t, ui.comments))));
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

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/view.ts
import { Checkbox, h_flex as h_flex9, Input, Popover as Popover2, v_flex as v_flex6 } from "gpui-base";
import { div as div11, svg as svg7 } from "gpui-kit";
var refreshButton = (t, refresh) => iconButton(t, "prs-refresh", "refresh-cw", "Refresh", refresh).tooltip("Refresh");
var row = (t, ui, pull) => {
  const done = pull.state === "merged" || pull.state === "closed";
  const number = ui.manyRepositories ? `${pull.repository} #${pull.number}` : `#${pull.number}`;
  const about = pull.agent === null ? number : `${number} · ${pull.agent}`;
  const states = [
    ...pull.blockers.map((blocker) => ({ label: BLOCKER_LABELS[blocker], color: destructiveColor(t) })),
    ...pull.progress.map((at) => ({ label: PROGRESS_LABELS[at], color: isDone(at) ? t.done : t.blocked }))
  ];
  const selected = ui.selectedUrl === pull.url;
  return button("pull-" + pull.url, controlName(`#${pull.number}`, [pull.title, pull.agent, ...states.map((state) => state.label)].filter(Boolean).join(", "))).selected(selected).w_full().min_w(0).flex_none().min_h(52).px(CONTROL_INSET_X).py(CARD_INSET_Y).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().when(selected, (el) => el.bg(hoverFill(t))).hover((el) => el.bg(selected ? hoverFill(t) : t.hover)).tooltip(`#${pull.number} · ${pull.title}`).on_click((event, cx) => {
    ui.open(pull, event.click_count === 2);
    cx.notify();
  }).child(iconPlace(pullTile(pull.state, TILE_SM))).child(v_flex6().flex_1().min_w(0).child(div11().min_w(0).truncate().text_size(BODY).text_color(done ? t.muted : t.foreground).when(done, (el) => el.line_through()).child(pull.title)).child(h_flex9().min_w(0).gap(INLINE_GAP).overflow_hidden().text_size(META).child(div11().min_w(0).truncate().text_color(t.muted).child(about)).children(states.map(({ label, color }) => div11().flex_none().text_color(color).child(label))))).when(!ui.compact, (el) => el.child(lineCounts2(t, pull.additions, pull.deletions))).child(div11().flex_none().min_w(36).text_size(META).text_color(t.muted).text_right().child(relativeTime(pull.updatedAt, ui.now)));
};
var heading = (t, ui, group) => button("prs-group-" + group.state, group.folded ? "Expand" : "Collapse", PULL_LABELS[group.state]).flex_none().h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).hover((s) => s.bg(hoverFill(t))).cursor_pointer().on_click((_, cx) => ui.toggleGroup(group.state, cx)).child(iconPlace(chevron(!group.folded).text_color(t.dim))).child(iconPlace(pullIcon(t, group.state))).child(countedLabel(t, PULL_LABELS[group.state], group.count));
var filterBox = (t) => menuBox(t, v_flex6().w(208)).text_color(t.foreground).on_mouse_down("left", (_, cx) => cx.stop_propagation());
var filterItem = (t, el) => menuItem(el).cursor_pointer().hover((s) => s.bg(t.hover));
var choices = (t, ui, kind, options) => {
  const hasMarks = options.some((option) => Boolean(option.mark));
  return filterBox(t).id("prs-filter-" + kind).role("menu").child(filterItem(t, button("prs-filter-back", "Back to filters").role("menu_item")).text_color(t.muted).on_click((_, cx) => ui.setMenu("filter", cx)).child(iconPlace(svg7(icon("chevron-left")).size(INLINE_ICON))).child("Filter")).when(!options.length, (el) => el.child(readable("prs-filter-none", "No agents").px(CONTROL_INSET_X).text_color(t.muted))).children(options.map(({ value, label, mark }) => {
    const on = ui[kind].has(value);
    return filterItem(t, Checkbox.new(`prs-choice-${kind}-${value}`).h_flex().role("menu_item_check_box").checked(on).accessibility_label(controlName("Filter by", label))).on_change((_, cx) => {
      cx.stop_propagation();
      ui.toggleFilter(kind, value, cx);
    }).when(hasMarks, (el) => el.child(iconPlace(mark ?? div11()))).child(div11().flex_1().min_w(0).truncate().child(label)).child(div11().size(INLINE_ICON).rounded(3).border_1().border_color(t.border).when(on, (el) => el.child(svg7(icon("check")).size_full().text_color(t.foreground))));
  }));
};
var filterMenu = (t, ui) => {
  if (ui.menu === "status")
    return choices(t, ui, "states", PULL_STATES.map((state) => ({ value: state, label: PULL_LABELS[state], mark: pullIcon(t, state) })));
  if (ui.menu === "blockers")
    return choices(t, ui, "blockers", BLOCKERS.map((b) => ({ value: b, label: BLOCKER_LABELS[b] })));
  if (ui.menu === "agent")
    return choices(t, ui, "agents", ui.agentNames.map((name) => ({ value: name, label: name })));
  const section = (menu, label, count) => filterItem(t, button("prs-filter-" + menu, label).role("menu_item")).on_click((_, cx) => ui.setMenu(menu, cx)).child(div11().flex_1().child(label)).when(count > 0, (el) => el.child(div11().text_size(META).text_color(t.muted).child(String(count)))).child(svg7(icon("chevron-right")).size(INLINE_ICON).text_color(t.muted));
  return filterBox(t).id("prs-filter").role("menu").child(readable("prs-filter-title", "Filter").px(CONTROL_INSET_X).py(CARD_INSET_Y).text_size(META).font_medium().text_color(t.muted)).child(section("status", "Status", ui.states.size)).child(section("blockers", "Blockers", ui.blockers.size)).child(section("agent", "Agent", ui.agents.size));
};
var toolbar = (t, ui) => {
  const filtered = ui.states.size + ui.blockers.size + ui.agents.size > 0;
  const open = ui.menu !== "";
  const trigger = button("prs-filter-button", "Filter pull requests").size(HIT_BOX).flex_none().items_center().justify_center().cursor_pointer().rounded(CARD_RADIUS).tooltip("Filter").when(filtered, (el) => el.bg(pressedColor(t))).hover((el) => el.bg(t.hover)).on_mouse_down("left", (_, cx) => cx.stop_propagation()).on_click((_, cx) => {
    cx.stop_propagation();
    ui.setMenu(open ? "" : "filter", cx);
  }).child(svg7(icon("filter")).size(CHROME_ICON).text_color(filtered ? t.foreground : t.muted));
  return h_flex9().flex_none().h(CARD_ROW_HEIGHT).gap(INLINE_GAP_TIGHT).items_center().child(h_flex9().flex_1().max_w(320).min_w(0).h(32).px(12).items_center().gap(INLINE_GAP_TIGHT).rounded(CARD_RADIUS).border_1().border_color(t.input).bg(t.background).text_size(META).text_color(t.muted).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(button("prs-search-icon", "Search pull requests").size(INLINE_ICON).flex_none().on_click(() => ui.search.focus()).child(svg7(icon("search")).size(INLINE_ICON))).child(Input.new(ui.search).accessibility_label("Search pull requests").flex_1().min_w(0).h_full().text_size(BODY).text_color(t.foreground))).child(div11().flex_grow(1)).child(Popover2.new("prs-filter-popover").anchor("top_right").open(open).on_open_change((next, cx) => {
    if (!next && open)
      ui.setMenu("", cx);
  }).trigger(trigger).when(open, (el) => el.content(filterMenu(t, ui)))).when(ui.refresh !== null, (el) => el.child(refreshButton(t, ui.refresh)));
};
var pullListView = (t, ui) => {
  const body = v_flex6().id("prs-list-pane").size_full().min_h(0).px(PANEL_INSET).pb(PANEL_INSET).gap(CARD_STACK_GAP).text_size(BODY).text_color(t.muted);
  if (!ui.total) {
    if (ui.notice)
      return body.child(h_flex9().items_center().gap(INLINE_GAP_TIGHT).child(readable("prs-note", ui.notice).flex_1().min_w(0).px(CONTROL_INSET_X)).when(ui.refresh !== null, (el) => el.child(refreshButton(t, ui.refresh))));
    if (ui.loading)
      return body.child(readable("prs-loading", "Loading pull requests…").px(CONTROL_INSET_X));
    return body.child(emptyState2(t, "prs-empty", "No pull requests yet", "Pull requests opened on GitHub for this project show up here."));
  }
  const rows = [];
  for (const group of ui.groups) {
    rows.push(heading(t, ui, group));
    if (!group.folded)
      rows.push(...group.rows.map((pull) => row(t, ui, pull)));
  }
  return body.child(toolbar(t, ui)).when(!!ui.notice, (el) => el.child(readable("prs-note", ui.notice).px(CONTROL_INSET_X).text_size(BODY))).child(rows.length ? v_flex6().id("prs-list").role("list").flex_1().min_h(0).overflow_y_scrollbar().children(rows) : readable("prs-no-hits", "No matching pull requests").px(CONTROL_INSET_X)).when(!!ui.searched, (el) => el.child(readable("prs-searched", ui.searched).px(CONTROL_INSET_X).text_size(BODY).text_color(t.muted)));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/index.ts
var folderUnavailable = (state) => unavailableFolderReason(state, panelProject(state).member?.environmentId);
var CHILD = "prs";
var REFRESH = 60000;
var SOON = 3000;

class Feed {
  value = null;
  loading = false;
  next = 0;
  notice = "";
  load(cx, read, loaded) {
    if (this.loading || Date.now() < this.next || !panelShows(CHILD))
      return;
    this.loading = true;
    this.next = Date.now() + REFRESH;
    cx.spawn(async (task) => {
      let fresh = null;
      try {
        fresh = await read((value) => {
          this.value = value;
          task.notify();
        });
        this.value = fresh;
        this.notice = "";
      } catch (error) {
        this.notice = error instanceof GitHubNotice ? error.message : "Unable to read pull requests";
      }
      this.loading = false;
      loaded(fresh);
      task.notify();
    });
  }
  refresh(cx) {
    this.next = 0;
    this.notice = "";
    cx.notify();
  }
}

class ProjectPulls {
  list = new Feed;
  expanded = new Set(["open"]);
  states = new Set;
  blockers = new Set;
  agents = new Set;
}

class PullPage {
  feed = new Feed;
  section = "description";
  patch = null;
  acting = false;
  refused = null;
}
var waits = (now) => now?.next?.kind === "wait" && now.next.why === LOOKS;
var pushed = (detail) => JSON.stringify([detail?.commitCount, detail?.commits.at(-1)?.oid, detail?.additions, detail?.deletions]);
var toggle = (set, value) => {
  if (!set.delete(value))
    set.add(value);
};

class PullRequests extends View {
  cx;
  feed = new SharedVibestState;
  github = new GitHub(exec);
  projects = new Map;
  pages = new Map;
  search = InputState.new({ placeholder: "Search pull requests" });
  searchFolds = new Set;
  menu = "";
  width = Infinity;
  pageWidth = 0;
  listWidth = LIST_DEFAULT;
  timer;
  errands = new Errands;
  recentOpen = new RecentListOpen;
  merge = null;
  reviews;
  searchFocused = false;
  commentFocused = false;
  init(_props, cx) {
    this.cx = cx;
    this.reviews = new ReviewController(TextareaState.new({ placeholder: "What is wrong here?", rows: 2 }), (on) => {
      this.commentFocused = on;
      setPanelFocus("prs", on || this.searchFocused);
    });
    this.search.on("change", (_, changed) => {
      this.searchFolds.clear();
      changed.notify();
    });
    this.search.on("focus", () => {
      this.searchFocused = true;
      setPanelFocus("prs", true);
    });
    this.search.on("blur", () => {
      this.searchFocused = false;
      setPanelFocus("prs", this.commentFocused);
    });
    if (checking4())
      return;
    cx.spawn(async (task) => {
      for (;; ) {
        if (await nextCommand() === "confirm-merge") {
          this.merge?.();
          this.merge = null;
          task.notify();
        }
      }
    });
  }
  close() {
    this.timer?.cancel();
    this.search.release();
    this.reviews.release();
    setPanelFocus("prs", false);
  }
  schedule(after = REFRESH) {
    this.timer?.cancel();
    this.timer = this.cx.timer.after(after, (tick) => {
      if (panelShows(CHILD))
        tick.notify();
    });
  }
  setMenu(menu, cx) {
    this.menu = menu;
    cx.notify();
  }
  pullComments(t, now, page, place, github, repository, url) {
    const detail = page.feed.value?.detail ?? null;
    const state = this.feed.state;
    const { chosen, groups, sessions } = panelProject(state);
    const branch = detail === null || page.feed.value?.isCrossRepository ? "" : detail.head;
    const worktrees = page.feed.value?.worktrees ?? [];
    const tree = branch === "" ? undefined : worktrees.find((each) => each.branch === branch);
    const worker = tree ? workerAt(state, { place, worktrees: worktrees.map((each) => each.path), folder: tree.path }) : null;
    const fallbackAgent = chosen ? pullAgent(chosen.group, branch, worker) : null;
    const focus = focusedVibestSession(groups, sessions, panes4());
    return pullReviewUi({
      t,
      cx: this.cx,
      state,
      group: chosen?.group ?? null,
      detail,
      url,
      repository,
      github: this.github,
      place: github,
      page,
      reviews: this.reviews,
      fallbackAgent,
      openSessionKey: focus === null ? null : sessionKey(focus.session.session),
      now
    });
  }
  renderPull(t, now, place, github, doc, edge) {
    const ref = doc.pull ? githubPull(doc.path) : null;
    if (!doc.pull || !ref)
      return null;
    const pageKey = `${place.project}:${doc.path}`;
    const page = this.pages.get(pageKey) ?? new PullPage;
    this.pages.set(pageKey, page);
    const before = page.feed.value;
    if (page.section === "changes" && page.patch === null)
      loadPullPatch(this.cx, this.github, github, ref.repository, doc.pull.number, page);
    page.feed.load(this.cx, () => this.github.pull(github, ref.repository, doc.pull.number), (fresh) => {
      if (fresh)
        this.took(page, before, fresh);
      if (waits(page.feed.value))
        page.feed.next = Date.now() + SOON;
      this.schedule(waits(page.feed.value) ? SOON : REFRESH);
    });
    const { comments, lines } = this.pullComments(t, now, page, place, github, ref.repository, doc.path);
    const width = this.width === Infinity && this.pageWidth > 0 ? edge?.kind === "toggle" && edge.shown ? this.pageWidth - listBounds(this.pageWidth, this.listWidth).size : this.pageWidth : this.width;
    return pullView(t, {
      now,
      url: doc.path,
      number: doc.pull.number,
      state: doc.pull.state,
      detail: page.feed.value?.detail ?? null,
      step: this.step(page, place, github, ref.repository),
      follow: this.follow(page, place),
      refused: page.refused,
      startAgent: () => this.startAgent(page, place),
      notice: page.feed.notice,
      section: page.section,
      patch: page.patch ?? READING_PATCH,
      lines,
      comments,
      width,
      edge,
      resize: (width, cx) => {
        const room = width / Number(settings2().zoom ?? 1);
        if (room === this.width)
          return;
        this.width = room;
        cx.notify();
      },
      select: (section, cx) => {
        page.section = section;
        cx.notify();
      },
      refresh: (cx) => {
        if (page.patch !== READING_PATCH && page.patch?.diff === null)
          page.patch = null;
        page.feed.refresh(cx);
      }
    });
  }
  onMouseDown(activeList, e, cx) {
    const kept = this.recentOpen.take(activeList ? "prs" : null, e.position);
    if (kept !== null) {
      showPanelFile(kept, true);
      cx.notify();
      return;
    }
    this.recentOpen.notePress(e.position);
  }
  wrap(t, content, activeList = false) {
    return v_flex7().id("prs").size_full().min_h(0).on_mouse_down("left", (e, cx) => this.onMouseDown(activeList, e, cx)).on_size_change((size, cx) => {
      const room = size.width / Number(settings2().zoom ?? 1);
      if (room === this.pageWidth)
        return;
      this.pageWidth = room;
      cx.notify();
    }).child(content);
  }
  renderUnavailablePull(t, now, doc, edge) {
    const envId = doc.pull?.environmentId;
    return pullView(t, {
      now,
      url: doc.path,
      number: doc.pull?.number ?? 0,
      state: doc.pull?.state ?? "open",
      detail: null,
      notice: unavailableFolderReason(this.feed.state, envId),
      step: null,
      follow: null,
      refused: null,
      startAgent: null,
      section: "description",
      patch: READING_PATCH,
      comments: null,
      width: this.width,
      edge,
      resize: () => {
        return;
      },
      select: () => {
        return;
      },
      refresh: () => {
        return;
      }
    });
  }
  pullTargetPlace(fallback, file) {
    const envId = file.pull?.environmentId;
    const projId = file.pull?.projectId;
    if (envId !== undefined && projId !== undefined) {
      const group = panelProject(this.feed.state).chosen?.group;
      const exact = group ? memberWorktreePlace(group, envId, projId) : null;
      if (!exact || exact.github.length === 0)
        return null;
      return {
        place: exact,
        github: { on: exact.on, cwd: exact.root, owners: exact.owners, repositories: exact.github }
      };
    }
    if (!fallback?.github.length)
      return null;
    return {
      place: fallback,
      github: { on: fallback.on, cwd: fallback.root, owners: fallback.owners, repositories: fallback.github }
    };
  }
  render() {
    const t = themeColors();
    const now = Date.now();
    const place = panelOpen(CHILD) ? worktreePlace(this.feed.state) : null;
    const panel = readPanel();
    const keptDoc = visibleDoc(panel);
    if (keptDoc?.pull) {
      const target = this.pullTargetPlace(place, keptDoc);
      if (target !== null) {
        if (this.errands.someEnded(this.feed.state))
          for (const page of this.pages.values())
            page.feed.next = 0;
        const shown = this.renderPull(t, now, target.place, target.github, keptDoc, null);
        if (shown !== null)
          return this.wrap(t, shown);
      }
      if (keptDoc.pull.environmentId !== undefined && keptDoc.pull.projectId !== undefined) {
        return this.wrap(t, this.renderUnavailablePull(t, now, keptDoc, null));
      }
    }
    if (!place?.github.length)
      return this.wrap(t, pullListView(t, {
        ...this.listUi(new ProjectPulls, null, now),
        notice: place ? "No repository of this project has a GitHub remote. Add one with git remote add to see its pull requests." : folderUnavailable(this.feed.state),
        refresh: null
      }));
    if (this.errands.someEnded(this.feed.state))
      for (const page of this.pages.values())
        page.feed.next = 0;
    const github = { on: place.on, cwd: place.root, owners: place.owners, repositories: place.github };
    const project = this.projects.get(place.project) ?? new ProjectPulls;
    this.projects.set(place.project, project);
    project.list.load(this.cx, (show) => this.github.list(github, project.list.value ?? NO_PULLS, (list, answered) => {
      setPanel(withPullStates(readPanel(), new Map(answered.map((row) => [row.url, row.state]))));
      show(list);
    }), (list) => {
      if (list)
        keepAvailable(project.agents, pullAgents(list.rows));
      this.schedule();
    });
    const openPull = listOpen(panel, "prs");
    const makeList = (selectedUrl, compact) => pullListView(t, {
      ...this.listUi(project, project.list.value, now),
      manyRepositories: place.github.length > 1,
      selectedUrl,
      compact,
      refresh: (cx) => project.list.refresh(cx),
      open: (row, keep) => {
        const file = { path: row.url, on: place.on, pull: { number: row.number, state: row.state } };
        if (keep)
          this.recentOpen.clear();
        else
          this.recentOpen.record("prs", file);
        showPanelFile(file, keep);
      }
    });
    if (!openPull?.pull)
      return this.wrap(t, makeList(null, false), true);
    const openTarget = this.pullTargetPlace(place, openPull);
    if (isNarrowList(this.pageWidth)) {
      const backEdge = {
        kind: "back",
        onBack: (cx) => {
          listBackPanel("prs");
          cx.notify();
        }
      };
      const narrow = openTarget === null ? this.renderUnavailablePull(t, now, openPull, backEdge) : this.renderPull(t, now, openTarget.place, openTarget.github, openPull, backEdge);
      return this.wrap(t, narrow ?? makeList(null, false), true);
    }
    const shownList = listShown(panel, "prs");
    const toggleEdge = {
      kind: "toggle",
      shown: shownList,
      onToggle: (cx) => {
        toggleListPanel("prs");
        cx.notify();
      }
    };
    const detail = openTarget === null ? this.renderUnavailablePull(t, now, openPull, toggleEdge) : this.renderPull(t, now, openTarget.place, openTarget.github, openPull, toggleEdge);
    if (detail === null)
      return this.wrap(t, makeList(null, false), true);
    const compact = listBounds(this.pageWidth, this.listWidth).size < WIDE_LIST_ROWS;
    const side = shownList ? makeList(openPull.path, compact) : null;
    return this.wrap(t, besideLayout("prs-beside", detail, side, this.pageWidth, this.listWidth, (width, cx) => {
      this.listWidth = width;
      cx.notify();
    }), true);
  }
  took(page, before, now) {
    setPanel(withPullStates(readPanel(), new Map([[now.detail.url, now.detail.state]])));
    if (before && pushed(now.detail) !== pushed(before.detail))
      page.patch = null;
    if (JSON.stringify(now.next) !== JSON.stringify(before?.next))
      page.refused = null;
  }
  startAgent(page, place) {
    const { chosen } = panelProject(this.feed.state);
    const detail = page.feed.value?.detail;
    if (chosen && detail)
      startWithTask(chosen.group, pullTask(detail.number, detail.title, detail.head), place.environmentId);
  }
  ask(errand, page, place) {
    const worktrees = page.feed.value?.worktrees ?? [];
    const tree = errand.branch === null ? undefined : worktrees.find((each) => each.branch === errand.branch);
    const folders = worktrees.map((each) => each.path);
    this.errands.ask(errand, this.feed.state, { place, worktrees: folders, folder: tree?.path ?? null }, this.cx);
  }
  errandStep(errand, page, place) {
    if (this.errands.isUnderWay(errand))
      return { label: ASKED };
    return {
      label: errand.label,
      press: (cx) => {
        this.ask(errand, page, place);
        cx.notify();
      }
    };
  }
  step(page, place, github, repository) {
    const next = page.feed.value?.next ?? null;
    if (next === null)
      return null;
    if (next.kind === "wait")
      return { label: next.why, note: true };
    if (next.kind === "ask")
      return this.errandStep(next.errand, page, place);
    const { act } = next;
    if (page.acting)
      return { label: act.doing };
    return {
      label: act.label,
      press: (cx) => {
        const go = () => this.act(page, github, repository, act);
        if (act.question === null)
          go();
        else {
          this.merge = go;
          openOverlay3({
            mod: "confirm",
            kind: "dialog",
            width: DIALOG_WIDTH,
            height: 185,
            props: { ...act.question, command: { name: "vibest-prs.confirm-merge" } }
          });
        }
        cx.notify();
      }
    };
  }
  follow(page, place) {
    const errand = page.feed.value?.follow;
    if (!errand)
      return null;
    return isFollowed(page.feed.value.detail.url, viewState.hub.get()?.automations ?? []) ? { label: "Followed until merged", note: true } : this.errandStep(errand, page, place);
  }
  act(page, github, repository, act) {
    const before = page.feed.value;
    if (page.acting || before === null)
      return;
    page.acting = true;
    page.refused = null;
    this.cx.spawn(async (task) => {
      try {
        await this.github.act(github, act.mutation);
        for (const project of this.projects.values())
          project.list.next = 0;
        const now = await this.github.pull(github, repository, before.detail.number).catch(() => null);
        page.feed.next = now === null || waits(now) ? 0 : Date.now() + REFRESH;
        if (now) {
          page.feed.value = now;
          this.took(page, before, now);
        }
      } catch (error) {
        page.refused = `${act.failed}: ${error instanceof GitHubNotice ? error.message : String(error)}`;
      }
      page.acting = false;
      task.notify();
    });
  }
  listUi(project, list, now) {
    const loaded = list ?? NO_PULLS;
    const filter = {
      query: this.search.value(),
      states: project.states,
      blockers: project.blockers,
      agents: project.agents
    };
    return {
      now,
      groups: pullGroups(loaded, filter, { expanded: project.expanded, search: this.searchFolds }),
      total: loaded.rows.length,
      searched: filtering(filter) ? searchedNote(loaded.totals) : "",
      notice: project.list.notice,
      loading: project.list.loading,
      manyRepositories: false,
      selectedUrl: null,
      compact: false,
      search: this.search,
      menu: this.menu,
      states: project.states,
      blockers: project.blockers,
      agents: project.agents,
      agentNames: pullAgents(loaded.rows),
      setMenu: (menu, cx) => this.setMenu(menu, cx),
      toggleFilter: (kind, value, cx) => {
        toggle(project[kind], value);
        cx.notify();
      },
      toggleGroup: (state, cx) => {
        toggleFold({ expanded: project.expanded, search: this.searchFolds }, filter.query.trim() !== "", state);
        cx.notify();
      },
      open: () => {}
    };
  }
}
export {
  PullRequests as default
};
