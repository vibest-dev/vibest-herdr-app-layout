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

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/index.ts
import { ScrollHandle } from "gpui-base";
import { div as div8, View } from "gpui-kit";
import { checking as checking4, nextCommand } from "herdr";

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

// packages/state/src/confirm-text.ts
var TITLE_WIDTH = 46;
var NAMES_SHOWN = 4;
var LIST_WIDTH = 60;
var WIDE = [
  [4352, 4447],
  [11904, 42191],
  [44032, 55203],
  [63744, 64255],
  [65072, 65103],
  [65280, 65376],
  [65504, 65510]
];
var width = (char) => {
  const code = char.codePointAt(0) ?? 0;
  return WIDE.some(([from, to]) => code >= from && code <= to) ? 2 : 1;
};
var textWidth = (text) => {
  let used = 0;
  for (const char of text)
    used += width(char);
  return used;
};
var fitting = (text, room) => {
  let used = 0;
  let units = 0;
  for (const char of text) {
    used += width(char);
    if (used > room)
      return units;
    units += char.length;
  }
  return units;
};
var confirmTitle = (verb, name) => {
  const room = TITLE_WIDTH - verb.length - 2;
  const plain = name.replace(/\s+/g, " ").trim();
  const whole = fitting(plain, room) === plain.length;
  return `${verb} ${whole ? plain : cut(plain, fitting(plain, room - 1) + MARK.length).replace(/[\s,，:：;；]+…$/u, MARK)}?`;
};
var nameList = (names) => {
  const counts = new Map;
  for (const name of names)
    counts.set(name, (counts.get(name) ?? 0) + 1);
  const entries = [...counts].map(([name, count]) => count === 1 ? name : `${name} ×${count}`);
  for (let shown = Math.min(entries.length, NAMES_SHOWN);shown > 0; shown--) {
    const more = entries.length - shown;
    const list = entries.slice(0, shown).join(", ") + (more > 0 ? ` and ${more} more` : "");
    if (textWidth(list) <= LIST_WIDTH)
      return list;
  }
  return "";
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
var newWorkMember = (group, shown, asked) => (shown && placeOfSpace([group], shown)?.member) ?? group.members.find((m) => m.environmentId === asked) ?? group.members[0];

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
var runningAgents = (sessions, parent) => sessions.filter((s) => s.session.environmentId === parent.environmentId && s.session.parentSessionId === parent.sessionId).flatMap((s) => [...runningAgents(sessions, s.session), ...runningInHc(s) ? [s] : []]);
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
var downEnvironments = (state) => {
  const ids = [state.localEnvironmentId, ...state.environments.map((each) => each.environmentId)];
  return new Set(ids.filter((id) => id !== null).filter((id) => isDisconnected(state, id)));
};
var hiddenTerminalNote = (state, session) => {
  const terminal = session.terminal;
  if (!terminal)
    return null;
  const environmentId = terminal.environmentId ?? session.environmentId;
  return environmentDown(state, environmentId) ?? state.environments.find((each) => each.environmentId === environmentId)?.here?.find((item) => item.runtime === terminal.runtime)?.note ?? null;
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
var RANK = { blocked: 5, error: 4, working: 3, done: 2, idle: 1, unknown: 0 };
var loudest = (statuses) => statuses.reduce((best, status) => status !== "unknown" && RANK[status] > RANK[best] ? status : best, "idle");
var STATUS_LABEL = {
  idle: null,
  working: "Working",
  blocked: "Needs you",
  done: "Done",
  error: "Error",
  unknown: null
};
var STATUS_TONE = {
  idle: "idle",
  working: "working",
  blocked: "blocked",
  done: "done",
  error: "blocked",
  unknown: "unknown"
};
var isAgentStatus = (status) => status in STATUS_TONE;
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
var closeTab = (open, tab) => {
  const at = open.indexOf(tab);
  if (at < 0 || open.length < 2 || tab === PINNED_TAB)
    return { open, next: null };
  const rest = open.filter((other) => other !== tab);
  return { open: rest, next: rest[Math.min(at, rest.length - 1)] ?? null };
};

// packages/state/src/project-status.ts
var projectStatus = (sessions, openAttention) => openAttention > 0 ? "blocked" : loudest(sessions.map(shownStatus));

// packages/state/src/start.ts
var shortPath = (directory, home) => home !== "" && (directory === home || directory.startsWith(`${home}/`)) ? `~${directory.slice(home.length)}` : directory;

// packages/state/src/project-card.ts
var FOLDER_MAX = 32;
var folderEnd = (folder) => {
  const parts = folder.split("/").filter((part) => part !== "");
  return parts.length <= 2 ? folder : `…/${parts.slice(-2).join("/")}`;
};
var tailFolder = (folder) => folder.length <= FOLDER_MAX ? folder : folderEnd(folder);
var plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
var note = {
  idle: null,
  working: "working",
  blocked: "needs you",
  done: null,
  error: "needs you",
  unknown: null
};
var agentsText = (open, running, waiting, away) => {
  if (open === 0)
    return "No agent running";
  if (running + waiting === 0)
    return away ? plural(open, "agent", "agents") : plural(open, "agent idle", "agents idle");
  return [
    ...running > 0 ? [plural(running, "agent running", "agents running")] : [],
    ...waiting > 0 ? [plural(waiting, "needs you", "need you")] : []
  ].join(" · ");
};
var projectCard = (g, home) => {
  const running = g.sessions.filter((s) => note[shownStatus(s)] === "working").length;
  const waiting = g.sessions.filter((s) => note[shownStatus(s)] === "needs you").length;
  const active = g.sessions.flatMap((s) => s.session.activeAt === null ? [] : [s.session.activeAt]);
  return {
    places: g.members.map((m) => ({
      machine: m.label ?? "This computer",
      iconMachine: m.machine === undefined ? m.environmentId : m.machine,
      folder: tailFolder(m.label === null ? shortPath(m.project.project.directory, home) : m.project.project.directory)
    })),
    agents: agentsText(g.sessions.length, running, waiting, g.sessions.some((s) => s.away)),
    status: STATUS_LABEL[projectStatus(g.sessions, 0)],
    lastActive: active.length === 0 ? null : Math.max(...active)
  };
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
var MARK_GLYPHS = 2;
var chosenText = (typed) => [...typed.trim()].slice(0, MARK_GLYPHS).join("");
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

// packages/state/src/session-archive.ts
var hasOwnWorktree = ({ session }, projectDirectory, hasRepositories) => hasRepositories && projectDirectory?.replace(/\/+$/, "") !== session.directory.replace(/\/+$/, "");
var worksInFolderOfPerson = ({ session }, sessions) => sessions.some(({ session: other }) => other.environmentId === session.environmentId && other.directory === session.directory && other.parentSessionId === null && other.remoteParent === undefined);
var isLive = ({ session }) => {
  if (session.state === "stopped" || session.state === "archived")
    return false;
  if (session.state !== "open")
    return true;
  const works = session.execution ? session.execution.outcome === null : session.task !== null;
  return session.terminal !== null || works;
};
var archivePrompt = (session, removesWorktree, hasRepositories, helpers) => {
  const who = isLive(session) ? "agent" : "session";
  const kept = hasRepositories ? " and its branch" : "";
  const first = `The ${who} ends for good and leaves the lists. Its messages${kept} are kept.`;
  const folder = removesWorktree ? "Before removing its worktree, Vibest saves unsaved files in Git for 90 days." : "The project folder is left alone.";
  const names = helpers.map((helper) => helper.session.title || helper.session.sessionId);
  const they = names.length === 1 ? "1 agent it started keeps" : `${names.length} agents it started keep`;
  const running = names.length === 0 ? "" : `

${they} running: ${nameList(names)}.`;
  return {
    title: confirmTitle("Archive", session.session.title || "this session"),
    detail: `${first} ${folder}${running}`
  };
};
var archiveRefusedPrompt = (name, message) => {
  const intro = "Messages are waiting that it has not taken. Archiving drops them.";
  return { title: confirmTitle("Archive", name), detail: message === "" ? intro : `${intro}

${message}` };
};
var archiveNote = (answer, ownWorktree) => {
  if (answer.pane === "kept")
    return { warning: true, detail: "Its terminal could not be closed." };
  if (answer.processes === "alive")
    return { warning: true, detail: "Its processes are still running." };
  if (answer.processes === "unknown")
    return { warning: true, detail: "Its processes could not be confirmed stopped." };
  if (answer.worktree !== "kept" || !ownWorktree)
    return { warning: false, detail: "" };
  return { warning: false, detail: answer.path ? `Its worktree was kept: ${answer.path}.` : "Its worktree was kept." };
};

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
import { exec, notify as notify2, openOverlay as openOverlay3, panes as panes3, run as run3, setShared as setShared8, shared as shared10, spaces as spaces5, terminals as terminals2, window as window3 } from "herdr";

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
var BUTTON_SM_PAD_X = 10;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var BUTTON_SM_HEIGHT = 28;
var BUTTON_ICON_XS = 24;
var BUTTON_ICON_SM = 28;
var MENU_ROW_H = 28;
var MENU_PAD = 4;
var DIALOG_WIDTH = 512;
var COMMAND_DIALOG_WIDTH = 576;
var DIALOG_FOOTER_RADIUS = RADIUS - 1;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};

// apps/vibest-herdr-app-layout/src/shared/context-menu-items.ts
var CONTEXT_MENU_WIDTH = 210;
var CONTEXT_ROW_H = MENU_ROW_H;
var SEPARATOR_H = 9;
var MENU_PAD_Y = 2 * MENU_PAD + 2;
var joinGroups = (groups) => {
  const out = [];
  for (const group of groups) {
    if (group.length === 0)
      continue;
    if (out.length > 0)
      out.push({ kind: "separator" });
    out.push(...group);
  }
  return out;
};
var contextMenuHeight = (items) => {
  let height = MENU_PAD_Y;
  for (const item of items) {
    height += item.kind === "separator" ? SEPARATOR_H : CONTEXT_ROW_H;
  }
  return Math.max(MENU_PAD_Y + CONTEXT_ROW_H, height);
};
var renameSessionItem = (projectKey, tabKey, now, inProject) => ({
  kind: "action",
  id: "ses-rename",
  label: inProject ? "Rename session…" : "Rename…",
  icon: "square-pen",
  action: { kind: "rename-session", projectKey, tabKey, now }
});
var projectColorItems = (projectKey, chosen) => [
  ...PROJECT_COLORS.map(({ name, color }) => ({
    kind: "action",
    id: `project-color-${name.toLowerCase()}`,
    label: name,
    dot: color,
    checked: chosen === color,
    action: { kind: "set-project-color", projectKey, color }
  })),
  { kind: "separator" },
  {
    kind: "action",
    id: "project-color-usual",
    label: "Usual color",
    action: { kind: "set-project-color", projectKey, color: null }
  }
];
var pinItem = ({ address, pinned }) => ({
  kind: "action",
  id: "ses-pin",
  label: pinned ? "Unpin" : "Pin",
  icon: pinned ? "pin-off" : "pin",
  action: { kind: "pin-terminal", terminal: address, pinned: !pinned }
});
var sessionMoreItems = (environmentId, sessionId, running) => {
  const items = [];
  if (running) {
    items.push({
      kind: "action",
      id: "ses-handoff",
      label: "Hand off…",
      icon: "arrow-up",
      action: { kind: "handoff-session", session: { environmentId, sessionId } }
    }, {
      kind: "action",
      id: "ses-stop",
      label: "Stop session",
      icon: "square",
      action: { kind: "stop-session", session: { environmentId, sessionId } }
    });
  }
  items.push({
    kind: "action",
    id: "ses-copy-id",
    label: "Copy session ID",
    icon: "files",
    action: { kind: "copy-text", text: sessionId }
  });
  return items;
};
var archiveSessionItem = (environmentId, sessionId, inProject) => ({
  kind: "action",
  id: "ses-archive",
  label: inProject ? "Archive session" : "Archive",
  icon: "archive",
  action: { kind: "archive-session", session: { environmentId, sessionId } }
});
var closeSessionItem = (projectKey, tabKey) => ({
  kind: "action",
  id: "ses-close-tab",
  label: "Close session",
  icon: "x",
  action: { kind: "close-project-tab", projectKey, tabKey }
});
var projectContextItems = (input) => {
  const { group, isMac, color = null, soleSession = null } = input;
  const localDir = group.members.find((m) => m.machine === null)?.project.project.directory || null;
  const projectDir = localDir ?? (group.members.find((m) => m.project.project.directory)?.project.project.directory || null);
  const colorItem = {
    kind: "submenu",
    id: "project-color",
    label: "Color",
    dot: color ?? projectMark(group.name).color,
    items: projectColorItems(group.key, color)
  };
  const location = isMac && localDir !== null ? [
    {
      kind: "action",
      id: "project-open-finder",
      label: "Open in Finder",
      icon: "folder",
      action: { kind: "open-finder", path: localDir }
    }
  ] : projectDir !== null ? [
    {
      kind: "action",
      id: "project-copy-path",
      label: "Copy path",
      icon: "folder",
      action: { kind: "copy-text", text: projectDir }
    }
  ] : [];
  const archiveProject = {
    kind: "action",
    id: "project-archive",
    label: "Archive project",
    icon: "circle-x",
    action: { kind: "archive-project", projectKey: group.key }
  };
  if (soleSession !== null) {
    const sessionChanges = [
      renameSessionItem(group.key, soleSession.key, soleSession.title, true),
      ...soleSession.terminal === null ? [] : [pinItem(soleSession.terminal)]
    ];
    const more = sessionMoreItems(soleSession.environmentId, soleSession.sessionId, soleSession.running);
    const ends = [
      archiveSessionItem(soleSession.environmentId, soleSession.sessionId, true),
      ...soleSession.closable ? [closeSessionItem(group.key, soleSession.key)] : [],
      archiveProject
    ];
    return joinGroups([sessionChanges, more, [colorItem, ...location], ends]);
  }
  const start = [
    {
      kind: "action",
      id: "project-new-session",
      label: "Start with a task…",
      icon: "plus",
      action: { kind: "start-task", projectKey: group.key, environmentId: null }
    }
  ];
  return joinGroups([start, [colorItem, ...location], [archiveProject]]);
};
var topbarTabContextItems = (input) => {
  const { tab, spaceTabCount, terminal = null } = input;
  if (tab.kind === "space-tab") {
    const changes = [
      {
        kind: "action",
        id: "space-rename-tab",
        label: "Rename…",
        icon: "square-pen",
        action: { kind: "rename-tab", tabId: tab.tabId }
      },
      ...terminal === null ? [] : [pinItem(terminal)]
    ];
    const ends = [
      {
        kind: "action",
        id: "space-close-tab",
        label: "Close terminal",
        icon: "x",
        action: { kind: "close-space-tab", tabId: tab.tabId }
      }
    ];
    if (spaceTabCount > 1) {
      ends.push({
        kind: "action",
        id: "space-close-others",
        label: "Close other terminals",
        icon: "circle-x",
        action: { kind: "close-other-space-tabs", spaceId: tab.spaceId, keepTabId: tab.tabId }
      });
    }
    return joinGroups([changes, ends]);
  }
  const { environmentId, sessionId, entry } = tab;
  const changes = [
    renameSessionItem(tab.projectKey, tab.key, tab.title, false),
    ...terminal === null ? [] : [pinItem(terminal)]
  ];
  const more = sessionMoreItems(environmentId, sessionId, entry.running);
  const ends = [
    archiveSessionItem(environmentId, sessionId, false),
    ...tab.closable ? [closeSessionItem(tab.projectKey, tab.key)] : []
  ];
  return joinGroups([changes, more, ends]);
};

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
var otherComputer = (place) => place.label === null ? null : environmentName(place);
var projectName = (group) => {
  const member = group.members[0];
  return controlName(group.label, undefined, member && placeLabel(member.environmentId, member.label));
};
var sessionName = (session, label) => {
  const title = session.title === session.sessionId ? "Untitled session" : session.title;
  return controlName(title, undefined, placeLabel(session.environmentId, label));
};

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared, shared } from "herdr";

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
var isInspectorTab = (item) => isPanelTab(item) && item !== "files" && item !== "changes" && item !== "prs";
var panelChild = (active) => {
  if (isInspectorTab(active))
    return "agents";
  if (isPanelTab(active))
    return active;
  if (active.pull)
    return "prs";
  if (active.issue)
    return "agents";
  return "files";
};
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

// packages/state/src/project-tabs.ts
var PROJECT_TABS_MAX = 12;
var EMPTY_PROJECT_TAB_LIST = { entries: [], activeKey: null, mru: [] };
var EMPTY_PROJECT_TABS = { byProject: {} };
var sessionTabKey = (ref) => `session:${sessionKey(ref)}`;
var entryTabKey = (entry) => sessionTabKey(entry);
var sessionTabLabel = (entry, liveTitle) => entry.name || liveTitle || entry.title || entry.sessionId;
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
var renameProjectTab = (state, projectKey, key, name) => {
  const list = projectTabList(state, projectKey);
  const index = list.entries.findIndex((item) => entryTabKey(item) === key);
  const current = index === -1 ? undefined : list.entries[index];
  if (!current)
    return state;
  const nextEntry = withOptionalName({
    kind: current.kind,
    environmentId: current.environmentId,
    sessionId: current.sessionId,
    title: current.title,
    topLevel: current.topLevel,
    running: current.running
  }, name ?? undefined);
  if (sameEntry(current, nextEntry))
    return state;
  const entries = list.entries.map((item, i) => i === index ? nextEntry : item);
  return withProjectList(state, projectKey, { ...list, entries });
};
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
var closeProjectTab = (state, projectKey, key) => {
  const list = projectTabList(state, projectKey);
  const index = list.entries.findIndex((item) => entryTabKey(item) === key);
  const target = index === -1 ? undefined : list.entries[index];
  if (!target || !isClosableEntry(target))
    return { next: state, focus: null };
  const entries = list.entries.filter((_, i) => i !== index);
  const valid = new Set(entries.map(entryTabKey));
  const mru = list.mru.filter((k) => k !== key && valid.has(k));
  if (list.activeKey !== key) {
    return {
      next: withProjectList(state, projectKey, { entries, activeKey: list.activeKey, mru }),
      focus: null
    };
  }
  const neighbor = entries[Math.min(index, entries.length - 1)] ?? null;
  if (neighbor === null) {
    return { next: withProjectList(state, projectKey, EMPTY_PROJECT_TAB_LIST), focus: null };
  }
  const nextKey = entryTabKey(neighbor);
  return {
    next: withProjectList(state, projectKey, { entries, activeKey: nextKey, mru: bumpMru(mru, nextKey, valid) }),
    focus: neighbor
  };
};
var previousProjectTab = (state, projectKey) => {
  const list = projectTabList(state, projectKey);
  if (list.entries.length < 2)
    return null;
  const byKey = new Map(list.entries.map((entry) => [entryTabKey(entry), entry]));
  for (const key of list.mru) {
    if (key === list.activeKey)
      continue;
    const match = byKey.get(key);
    if (match)
      return match;
  }
  return list.entries.find((entry) => entryTabKey(entry) !== list.activeKey) ?? null;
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
var projectTabAtIndex = (state, projectKey, oneBasedIndex) => {
  if (oneBasedIndex < 1)
    return null;
  return projectTabList(state, projectKey).entries[oneBasedIndex - 1] ?? null;
};
var findProjectForSession = (state, ref) => {
  for (const [projectKey, list] of Object.entries(state.byProject)) {
    if (list.entries.some((entry) => ref !== null && sameSession(entry, ref)))
      return projectKey;
  }
  return null;
};
var pruneProjectTabs = (state, live) => {
  const liveByKey = new Map(live.sessions.map((s) => [sessionTabKey(s), s]));
  const topsByProject = new Map;
  for (const session of live.sessions) {
    if (!session.isTop || !session.running || live.downEnvironments.has(session.environmentId))
      continue;
    const list = topsByProject.get(session.projectKey) ?? [];
    list.push(session);
    topsByProject.set(session.projectKey, list);
  }
  const allProjects = new Set([...Object.keys(state.byProject), ...topsByProject.keys()]);
  const nextByProject = {};
  for (const projectKey of allProjects) {
    const list = state.byProject[projectKey] ?? EMPTY_PROJECT_TAB_LIST;
    const topEntries = [];
    const extraEntries = [];
    const seen = new Set;
    let nestedUnder = null;
    for (const entry of list.entries) {
      const key = entryTabKey(entry);
      if (seen.has(key))
        continue;
      if (live.downEnvironments.has(entry.environmentId)) {
        seen.add(key);
        const unreachable = { ...entry, running: false };
        if (entry.topLevel)
          topEntries.push(unreachable);
        else
          extraEntries.push(unreachable);
        continue;
      }
      const match = liveByKey.get(key);
      if (match) {
        if (match.projectKey !== projectKey || !match.running)
          continue;
        seen.add(key);
        const refreshed = withOptionalName({
          kind: "session",
          environmentId: entry.environmentId,
          sessionId: entry.sessionId,
          title: match.title || entry.title,
          topLevel: match.isTop,
          running: match.running
        }, entry.name);
        if (refreshed.topLevel)
          topEntries.push(refreshed);
        else if (entry.topLevel) {
          if (list.activeKey === key && match.parentId !== null) {
            nestedUnder = { environmentId: match.parentEnvironmentId ?? entry.environmentId, parentId: match.parentId };
          }
        } else
          extraEntries.push(refreshed);
      } else if (live.pendingEnvironments === null || live.pendingEnvironments.has(entry.environmentId)) {
        seen.add(key);
        if (entry.topLevel)
          topEntries.push(entry);
        else
          extraEntries.push(entry);
      }
    }
    const tops = topsByProject.get(projectKey) ?? [];
    const order = new Map(tops.map((top, index) => [sessionTabKey(top), index]));
    for (const [at, top] of tops.entries()) {
      const key = sessionTabKey(top);
      if (seen.has(key))
        continue;
      seen.add(key);
      const entry = {
        kind: "session",
        environmentId: top.environmentId,
        sessionId: top.sessionId,
        title: top.title,
        topLevel: true,
        running: true
      };
      const before = topEntries.findIndex((tab) => {
        const other = order.get(entryTabKey(tab));
        return other !== undefined && other > at;
      });
      if (before === -1)
        topEntries.push(entry);
      else
        topEntries.splice(before, 0, entry);
    }
    const entries = [...topEntries, ...extraEntries];
    if (entries.length === 0)
      continue;
    const valid = new Set(entries.map(entryTabKey));
    const mru = list.mru.filter((k) => valid.has(k));
    const parentKey = nestedUnder === null ? null : sessionTabKey({ environmentId: nestedUnder.environmentId, sessionId: nestedUnder.parentId });
    const activeKey = parentKey !== null && valid.has(parentKey) ? parentKey : list.activeKey !== null && valid.has(list.activeKey) ? list.activeKey : mru[0] ?? (entries[0] ? entryTabKey(entries[0]) : null);
    nextByProject[projectKey] = { entries, activeKey, mru };
  }
  return { byProject: nextByProject };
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
var switchChoice = (key, projectKeys, spaceIds) => {
  if (projectKeys.includes(key))
    return "project";
  if (spaceIds.includes(key))
    return "space";
  return null;
};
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

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
var OPEN_MENU_KEY = SIGNAL.openMenu;
var openMenu = (spec) => {
  const menu = `${Date.now()}:${Math.random()}`;
  setShared(OPEN_MENU_KEY, menu);
  openOverlay({ ...spec, props: { ...spec.props, menu } });
};

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared as setShared2, shared as shared2 } from "herdr";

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
var layoutSteps = (root, view, project) => {
  const changed = ([stack, child]) => findNode(root, stack)?.active === child ? [] : [{ stack, child }];
  const switched = changed([WORKSPACE, view]);
  return switched.length > 0 || view !== "project-view" ? switched : Object.entries(project).flatMap(changed);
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
var keepsPanelFocus = (mode) => panelVisibility(mode)[RIGHT_PANEL];
var anyPanelFocused = (map) => Object.values(map).some(Boolean);
var isRecentClose = (closedAt, now, windowMs = 150) => closedAt > 0 && now >= closedAt && now - closedAt <= windowMs;

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared2(FOCUS_KEY) ?? ""));
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared2(FOCUS_KEY, "");
};
var markPanelClosedNow = () => {
  setShared2(CLOSED_AT_KEY, String(Date.now()));
};
var recentlyClosedPanel = (windowMs = 150) => {
  const raw = Number(shared2(CLOSED_AT_KEY) ?? 0);
  return Number.isFinite(raw) && isRecentClose(raw, Date.now(), windowMs);
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared7, window as window2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window } from "herdr";
var liveLayout = () => {
  const raw = layout();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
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
var tabInFront = (focus, mode) => mode !== "panel" && overTab(focus) === null;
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

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var HUB_PAGES = ["attention", "automation"];

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared4, shared as shared4, spaces } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/live-tabs.ts
var projectLiveTabs = (stored, input) => {
  const liveSessions = [];
  for (const group of input.groups) {
    for (const session of [...group.sessions].sort(byCreation)) {
      liveSessions.push({
        projectKey: group.key,
        environmentId: session.session.environmentId,
        sessionId: session.session.sessionId,
        title: session.session.title,
        isTop: session.parent === null,
        running: runningInHc(session),
        parentId: session.parent,
        parentEnvironmentId: session.parentEnvironmentId
      });
    }
  }
  const { pendingEnvironments, downEnvironments } = input;
  return pruneProjectTabs(stored, { sessions: liveSessions, pendingEnvironments, downEnvironments });
};
var renameLiveProjectTab = (stored, input, projectKey, key, name) => {
  const projected = projectLiveTabs(stored, input);
  const renamed = renameProjectTab(projected, projectKey, key, name);
  return projectTabsEqual(projected, renamed) ? null : renamed;
};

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
var PENDING_MS = 1000;
var fullKeyOf = (projectKey, tabKey) => `${projectKey}\x00${tabKey}`;
var writeSyncState = (next) => {
  const raw = JSON.stringify(next);
  if (String(shared4(SYNC_KEY) ?? "") !== raw)
    setShared4(SYNC_KEY, raw);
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
var renameSessionTab = (input, projectKey, key, name) => {
  const before = readProjectTabs();
  const next = renameLiveProjectTab(before, input, projectKey, key, name);
  if (next === null)
    return before;
  if (!projectTabsEqual(before, next))
    writeProjectTabs(next);
  return next;
};
var removeProjectTab = (projectKey, key) => {
  const before = readProjectTabs();
  const beforeList = projectTabList(before, projectKey);
  const result = closeProjectTab(before, projectKey, key);
  if (!projectTabsEqual(before, result.next))
    writeProjectTabs(result.next);
  if (result.focus !== null) {
    writeSyncState({
      pendingUntil: Date.now() + PENDING_MS,
      observedFullKey: fullKeyOf(projectKey, entryTabKey(result.focus))
    });
  } else if (beforeList.activeKey === key) {
    writeSyncState({ pendingUntil: 0, observedFullKey: fullKeyOf(projectKey, key) });
  }
  return result;
};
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
var liveProjectTabs = (input) => projectLiveTabs(readProjectTabs(), input);

// apps/vibest-herdr-app-layout/src/shared/start-places.ts
var startPlace = (request) => request.places.find((p) => p.environmentId === request.environmentId);
var startPlaces = (group) => group.members.map(({ project, ...place }) => ({
  ...place,
  projectId: project.project.projectId,
  directory: project.project.directory
}));

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
import net from "net";
import { appHome, home, readTextFile, setShared as setShared5, shared as shared5, terminals } from "herdr";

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
var stopSession = async ({ sessionId, environmentId }) => {
  await call("session.stop", { params: { sessionId }, environmentId });
};
var archiveSession = async ({ sessionId, environmentId }, payload = {}) => call("session.archive", { params: { sessionId }, payload, environmentId });
var everTalked = async () => ((await call("session.list", { query: { allProjects: "true", stopped: "true", limit: "1" } }))?.data.length ?? 0) > 0;
var archiveProject = async (projectId, environmentId, force = false) => {
  await call("project.archive", { params: { projectId }, payload: force ? { force: true } : {}, environmentId });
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
var hubPage = () => HUB_PAGES.find((page) => page === shared6(SIGNAL.hubPage)) ?? null;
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
var setPanelMode = (mode) => {
  if (!keepsPanelFocus(mode))
    clearPanelFocus();
  const root = liveLayout();
  for (const [id, visible] of Object.entries(panelVisibility(mode))) {
    if (Boolean(findNode(root, id)?.hidden) === visible)
      run(visible ? "layout.show" : "layout.hide", { id });
  }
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

// packages/state/src/project-page.ts
var startAmong = (request, places) => ({
  ...request,
  places,
  environmentId: places.some((place) => place.environmentId === request.environmentId) ? request.environmentId : places[0].environmentId
});
var projectTargetOn = (group, wanted, environmentId) => {
  const restored = wanted !== null && wanted.environmentId === environmentId ? group.sessions.find((s) => sameSession(s.session, wanted) && s.address !== null) : undefined;
  const liveTops = group.tops.filter((s) => s.session.environmentId === environmentId && s.address !== null);
  return { session: restored ?? mainSession(liveTops), environmentId, fresh: false };
};
var followedTop = (group, start) => {
  if (start?.key !== group.key)
    return null;
  const { launched, fresh } = start;
  if (launched !== null)
    return group.tops.find((s) => sameSession(s.session, launched)) ?? null;
  return fresh ? null : mainSession(group.tops);
};
var afterHold = (group, held, hasPane) => {
  const living = group.tops.find((s) => sameSession(s.session, held));
  if (!living)
    return mainSession(group.tops) ?? "start";
  return living.address !== null && hasPane(living.address) ? living : null;
};
var closeStartPage = (groups, start, actions) => {
  const group = groups.find((g) => g.key === start?.key);
  if (!group)
    return;
  if (group.tops.length > 0)
    return actions.restore(group);
  actions.setStart(null);
  actions.overview(group);
};
var projectAfterLastTab = (shown, groups, spaces) => {
  if (shown === null)
    return null;
  const space = spaces.find((s) => s.id === shown.spaceId);
  if (space && !space.active)
    return null;
  const group = groups.find((g) => g.key === shown.projectKey);
  if (!group)
    return null;
  const { session } = shown;
  if (session === null)
    return space ? null : group;
  if (group.tops.some((s) => sameSession(s.session, session)))
    return space?.tabs.some((t) => t.id === shown.tabId) ? null : group;
  return group.tops.length === 0 ? group : null;
};

// packages/state/src/thread-title.ts
var leading = (s) => s.replace(/^[^\p{L}\p{N}]+/u, "").trim();
var looksLikePath = (s) => /^[~/]|^[A-Za-z]:\\/.test(s) || s.includes("@");
var threadTitle = (tab, tabPanes) => {
  if (tab.named)
    return tab.name;
  const lead = tabPanes.find((p) => p.program?.agent) ?? tabPanes.find((p) => p.terminal) ?? tabPanes[0];
  const raw = (lead?.title ?? "").trim();
  const live = leading(raw);
  if (live && live !== lead?.terminal && !looksLikePath(raw) && live.toLowerCase() !== lead?.program?.key)
    return live;
  return lead?.program?.agent ? lead.program.name : `Terminal ${tab.index}`;
};

// packages/state/src/space-tabs.ts
var sessionTerminals2 = ({ members, sessions }) => sessions.flatMap(({ address, session }) => {
  const { terminal } = session;
  const labeled = address === null ? [] : [address];
  if (terminal?.runtime !== "hc" || !terminal.target.address)
    return labeled;
  const environmentId = terminal.environmentId ?? session.environmentId;
  const machine = members.find((m) => m.environmentId === environmentId)?.machine;
  return [...labeled, `${machine ? `${machine}/` : ""}${terminal.target.address}`];
});
var projectTerminals = (groups, spaces, panes) => {
  const held = new Set(groups.flatMap(sessionTerminals2));
  const counts = new Map;
  return spaces.flatMap((space) => {
    const place = placeOfSpace(groups, space);
    if (place === null)
      return [];
    const projectKey = place.group.key;
    return space.tabs.flatMap((tab) => {
      const tabPanes = panes.filter((pane) => pane.tab === tab.id);
      const terminals = tabPanes.flatMap((pane) => pane.terminal === null ? [] : [pane.terminal]);
      const [terminal] = terminals;
      if (isProjectTab(tab.id) || terminal === undefined || terminals.some((t) => held.has(t)))
        return [];
      const index = (counts.get(projectKey) ?? 0) + 1;
      const program = tabPanes.find((pane) => pane.terminal === terminal)?.program;
      counts.set(projectKey, index);
      return [
        {
          tabId: tab.id,
          spaceId: space.id,
          projectKey,
          member: place.member,
          terminal,
          title: threadTitle({ ...tab, index }, tabPanes),
          program: program && program.key !== "shell" ? program.name : "Terminal",
          status: loudest(tab.status !== null && isAgentStatus(tab.status) ? [tab.status] : []),
          active: space.active && tab.active
        }
      ];
    });
  });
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
import { div } from "gpui-kit";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);

// apps/vibest-herdr-app-layout/src/shared/first-start-now.ts
import { machines, shared as shared8, spaces as spaces3 } from "herdr";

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
  asked: Boolean(shared8(SIGNAL.startAsked))
});
var firstPageNow = () => firstStartNow(feed.listed, inTheMiddle()).page;
var lastUsedProject = (groups) => {
  const recent = viewState.recentProjects.get();
  return recent.map((key) => groups.find((group) => group.key === key)).find((group) => group !== undefined) ?? groups[0];
};

// apps/vibest-herdr-app-layout/src/shared/project-page.ts
var terminalNow = (shown, groups) => groups.find((g) => g.key === shown?.projectKey)?.tops.find((s) => shown?.session && sameSession(s.session, shown.session))?.address;
var leftProject = (shown, groups, spaces, tab, note) => {
  if (shown?.session === null && note !== "")
    return null;
  const terminal = terminalNow(shown, groups);
  if (shown && tab !== shown.tabId && terminal && terminal !== shown.terminal)
    return groups.find((g) => g.key === shown.projectKey) ?? null;
  return projectAfterLastTab(shown, groups, spaces);
};
var pageOverTab = (page, tab, spaces) => page.originTab === tab || spaces.some((s) => s.tabs.some((t) => t.id === page.originTab)) ? page : { ...page, originTab: tab };
var shownAfter = (before, space, tabId, projectKey, front) => {
  if (!space || !isProjectSpace(space.id))
    return null;
  if (projectKey && tabId)
    return { projectKey, session: front?.session ?? null, terminal: front?.address ?? null, spaceId: space.id, tabId };
  return before?.spaceId === space.id ? before : null;
};
var afterHeld = (group, held, tabOf, activeTab) => {
  const session = afterHold(group, held, (terminal) => tabOf(terminal) !== undefined);
  if (session === null)
    return null;
  if (session === "start")
    return "start";
  const terminal = session.address;
  return terminal === null ? null : { session, terminal, here: tabOf(terminal) === activeTab };
};
var afterStart = (group, start, hasPane) => {
  const session = followedTop(group, start);
  const terminal = session?.address;
  return session && terminal && hasPane(terminal) ? { session, terminal } : null;
};

class ProjectPage {
  shown = null;
  originTab;
  follow({ tab, spaces, page, homeKey, covered, groups, note }) {
    const terminal = terminalNow(this.shown, groups);
    if (this.shown?.tabId === tab && terminal)
      this.shown = { ...this.shown, terminal };
    const { shown } = this;
    const start = page && !("session" in page) ? page : null;
    if (page && (covered || !start)) {
      this.originTab = tab;
      return { child: "start" };
    }
    const open = start && pageOverTab(start, tab, spaces);
    if (open)
      this.originTab = open.originTab;
    else if (homeKey === null || this.originTab === undefined)
      this.originTab = tab;
    if (!covered && this.originTab === tab) {
      if (open)
        return open === start ? { child: "start" } : { child: "start", page: open };
      if (homeKey !== null)
        return { child: PROJECT_HOME };
    }
    const left = leftProject(shown, groups, spaces, tab, note);
    if (left && shown?.session) {
      const { environmentId, sessionId } = shown.session;
      this.shown = null;
      return { child: "start", page: { key: left.key, session: { environmentId, sessionId }, since: Date.now() } };
    }
    if (left && !covered)
      return { child: "start", start: left };
    return open ? { child: "terminals", page: null } : { child: "terminals" };
  }
}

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
var harnessTitle = (title, harness) => harness ? `${harness.label} · ${title}` : title;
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

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var LEGACY_SPACE = "vibest-projects";
var viewBelowHub = (pageKey, spaces) => {
  if (pageKey !== null)
    return "project";
  const active = spaces.find((s) => s.active);
  return active !== undefined && isProjectSpace(active.id) ? "project" : "space";
};
var viewShown = (hub, firstPage, pageKey, spaces) => firstPage !== null ? "first" : hub ? "hub" : viewBelowHub(pageKey, spaces);
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;
var nativeTabTitle = (s, tops) => {
  const { title, harness } = s.session;
  const shared = s.parent === null && tops.some((top) => top.session.environmentId === s.session.environmentId && top.session.title === title && top.session.harness !== harness);
  return shared ? harnessTitle(title, harnessVisual(harness, [])) : title;
};
var spaceUpkeep = (spaces, panes, sessions) => {
  const spaceOf = new Map(spaces.flatMap((space) => space.tabs.map((tab) => [tab.id, space])));
  const tabOf = new Map(spaces.flatMap((space) => space.tabs.map((tab) => [tab.id, tab])));
  const steps = [];
  const renamed = new Set;
  for (const s of sessions) {
    const pane = panes.find((p) => p.terminal === s.terminal);
    const space = pane === undefined ? undefined : spaceOf.get(pane.tab);
    const tab = pane === undefined ? undefined : tabOf.get(pane.tab);
    if (space === undefined || tab === undefined)
      continue;
    if (local(space.id) === LEGACY_SPACE) {
      steps.push({ kind: "move", terminal: s.terminal });
      continue;
    }
    if (local(space.id) !== projectSpace(s.projectId))
      continue;
    if (s.projectLabel !== "" && space.name !== s.projectLabel && !renamed.has(space.id)) {
      renamed.add(space.id);
      steps.push({ kind: "rename-space", id: space.id, name: s.projectLabel });
    }
    if (s.title !== "" && tab.name !== s.title)
      steps.push({ kind: "rename-tab", id: tab.id, name: s.title });
  }
  for (const space of spaces) {
    const tabs = new Set(space.tabs.map((tab) => tab.id));
    if (local(space.id) === LEGACY_SPACE && !panes.some((p) => tabs.has(p.tab)))
      steps.push({ kind: "close-space", id: space.id });
  }
  return steps;
};
var tabSessionRef = (tab, groups) => {
  if (!isProjectTab(tab))
    return null;
  const name = local(tab);
  const machine = name === tab ? null : tab.slice(0, tab.length - name.length - 1);
  const owners = new Set(groups.flatMap((g) => g.members.filter((m) => m.machine === machine).map((m) => m.environmentId)));
  return owners.size === 1 ? { environmentId: [...owners][0], sessionId: name.slice(TAB_PREFIX.length) } : null;
};

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_FONT = "JetBrains Mono";
var terminalFont = () => String(settings().font ?? "");
var monoFont = () => terminalFont() || HERDR_TERMINAL_FONT;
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
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var chosenColor = (background, selected, light) => {
  if (selected.toLowerCase() !== background.toLowerCase())
    return selected;
  return light ? "#0000000f" : "#ffffff14";
};
var destructiveColor = (t) => isLight(t) ? DESTRUCTIVE_LIGHT : DESTRUCTIVE_DARK;
var pressedColor = (t) => isLight(t) ? PRESSED_LIGHT : PRESSED_DARK;
var agentStatusColor = (t, status) => status === "error" ? destructiveColor(t) : t[STATUS_TONE[status]];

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

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var statusText = (t, status) => {
  const label = STATUS_LABEL[status];
  return label === null ? null : readable("project-status", label).flex_none().text_size(META).text_color(agentStatusColor(t, status));
};
var RECENT_KEEP = 8;
var FOCUS_TRIES = 30;
var FOCUS_MS = 100;
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
var PENDING_LAUNCH_MS = 30000;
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
var recentProjects = (groups) => viewState.recentProjects.get().filter((key) => groups.some((group) => group.key === key));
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
var viewMode = () => viewShown(hubPage() !== null, checking2() ? null : firstPageNow(), projectPageKey(), spaces4());
var setStart = (page) => setShared7(START, page ? JSON.stringify(page) : null);
var showStart = (request) => {
  clearPanelFocus();
  leaveHub();
  setStart(request);
  run2("layout.select", { stack: MAIN, child: request ? "start" : "terminals" });
};
var showHub = (page) => {
  setShared7(SIGNAL.startAsked, null);
  setShared7(SIGNAL.hubPage, page);
};
var showTabs = () => showStart(null);
var showProjectHome = (group, environmentId = group.members[0].environmentId) => {
  remember(group.key);
  clearPanelFocus();
  setStart(null);
  setShared7(SIGNAL.homeEnvironment, environmentId);
  run2("layout.select", { stack: MAIN, child: PROJECT_HOME });
  if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
    setPanelMode("split");
};
var openTerminals = (groups) => {
  const shown = viewMode() === "project" && projectPageKey() === null;
  return projectTerminals(groups, spaces4(), panes2()).map((t) => ({ ...t, active: t.active && shown }));
};
var openTerminal = ({ projectKey, spaceId, tabId }) => {
  remember(projectKey);
  leaveFullPanel();
  showTabs();
  run2("space.select", { id: spaceId });
  run2("tab.select", { id: tabId });
};
var selectSpace = (id) => {
  showTabs();
  run2("space.select", { id });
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
var shownSpace = () => spaces4().find((s) => s.active && !isProjectSpace(s.id))?.id ?? null;
var followSpace = () => {
  const space = viewMode() === "space" ? shownSpace() : null;
  if (space !== null)
    rememberPlace(space);
};
var openTop = (group, top, cx) => {
  remember(group.key);
  if (top.address === null)
    return;
  leaveFullPanel();
  showMain(top.address, group, top, cx);
};
var openAgentTerminal = (group, session, hasPlace, cx) => {
  if (session.address === null)
    return;
  if (session.parent === null && group.tops.includes(session)) {
    openTop(group, session, cx);
    return;
  }
  clearPanelFocus();
  leaveFullPanel();
  showTabs();
  remember(group.key);
  run2(hasPlace ? "pane.focus" : "terminal.keep", { terminal: session.address });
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
var openProjectNewMenu = (group, defaultEnvironmentId, at = "pointer", agentsOnly = false) => {
  const shown = projectPageKey() === null ? spaces4().find((s) => s.active) : undefined;
  openMenu({
    mod: "vibest-new-menu",
    kind: "popup",
    width: 260,
    height: 560,
    at,
    props: {
      projectKey: group.key,
      label: fullName(group),
      places: startPlaces(group),
      environmentId: newWorkMember(group, shown, defaultEnvironmentId).environmentId,
      agentsOnly
    }
  });
};
var startProjectTerminal = (cx, group) => {
  const shown = projectPageKey() === null ? spaces4().find((s) => s.active) : undefined;
  const member = newWorkMember(group, shown);
  const place = startPlaces(group).find((each) => each.environmentId === member.environmentId);
  if (place)
    requestNewTerminal(cx, group.key, place);
};
var startProjectTask = (group, cx) => {
  const shown = projectPageKey() === null ? spaces4().find((s) => s.active) : undefined;
  const member = newWorkMember(group, shown);
  openSessionOrStart(group, { session: null, environmentId: member.environmentId, fresh: true }, cx);
};
var pendingLaunch = () => {
  const raw = shared9(PENDING_LAUNCH_KEY);
  if (!raw)
    return null;
  try {
    const parsed = JSON.parse(String(raw));
    return parsed?.projectKey && parsed?.environmentId && parsed?.sessionId ? parsed : null;
  } catch {
    return null;
  }
};
var launchProjectAgent = async (projectKey, place, harness) => {
  remember(projectKey);
  const launched = await launch(place.projectId, { harness, runtime: "hc", focus: false, harnessSession: "new" }, place.environmentId);
  if (launched !== null) {
    const next = { projectKey, ...launched, until: Date.now() + PENDING_LAUNCH_MS };
    setShared7(PENDING_LAUNCH_KEY, JSON.stringify(next));
  }
};
var requestNewAgent = (cx, projectKey, place, harness) => {
  cx.spawn(async () => {
    await launchProjectAgent(projectKey, place, harness).catch(() => {
      notify({ title: `Couldn't start ${harness}`, level: "error" });
    });
  }, { owner: null });
};
var requestNewTerminal = (cx, projectKey, place) => {
  const { machine, directory, projectId } = place;
  const labels = ["vibest.runtime=hc", `vibest.project=${projectId}`, `herdr.space=${projectSpace(projectId)}`];
  const open = async () => {
    if (machine === undefined)
      throw new Error("no herdr-core machine");
    const opened = await hc([
      "run",
      "--bg",
      "--keep",
      "--no-parent",
      "--no-notify",
      "--json",
      ...machine === null ? [] : ["--on", machine],
      "--cwd",
      directory,
      ...labels.flatMap((label) => ["--label", label])
    ]);
    if (opened.code !== 0)
      throw new Error(opened.stderr);
    const { address } = JSON.parse(opened.stdout);
    remember(projectKey);
    leaveFullPanel();
    showTabs();
    focusWhenShown(address, null, cx);
  };
  cx.spawn(async () => {
    await open().catch(() => notify({ title: "Couldn't open a terminal", level: "error" }));
  }, { owner: null });
};
var followPendingLaunch = (groups, cx) => {
  const pending = pendingLaunch();
  if (!pending)
    return;
  if (Date.now() > pending.until) {
    setShared7(PENDING_LAUNCH_KEY, null);
    return;
  }
  const group = groups.find((g) => g.key === pending.projectKey);
  const wanted = group?.tops.find((s) => sameSession(s.session, pending));
  if (group && wanted?.address) {
    setShared7(PENDING_LAUNCH_KEY, null);
    leaveFullPanel();
    showMain(wanted.address, group, wanted, cx);
  }
};
var focusProjectTab = (projectKey, entry, groups, sessions, cx) => {
  clearPanelFocus();
  const live = sessions.find((s) => sameSession(s.session, entry));
  const group = groups.find((g) => g.key === projectKey) ?? groups.find((g) => g.sessions.some((s) => sameSession(s.session, entry)));
  if (!live || live.address === null)
    return false;
  if (live.parent === null && group && group.tops.includes(live)) {
    openTop(group, live, cx);
    return true;
  }
  return showSession(live, group ?? { key: projectKey });
};
var openProjectAt = (group, wanted, cx) => {
  const restored = wanted ? group.sessions.find((s) => sameSession(s.session, wanted) && s.address !== null) : undefined;
  openSessionOrStart(group, { session: restored ?? mainSession(group.tops), environmentId: group.members[0].environmentId, fresh: false }, cx);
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
var openProject = (group, cx) => openProjectAt(group, lastActiveProjectTab(readProjectTabs(), group.key), cx);
var openProjectOn = (group, environmentId, cx) => openSessionOrStart(group, projectTargetOn(group, lastActiveProjectTab(readProjectTabs(), group.key, environmentId), environmentId), cx);
var closeStartTab = (groups, cx) => {
  closeStartPage(groups, startRequest(), {
    setStart,
    restore: (group) => openProject(group, cx),
    overview: (group) => {
      updatePanel({ active: "overview" }, memberKeyOf(group.members[0]));
      showProjectHome(group);
    }
  });
};
var closeCurrentProjectTab = (projectKey, key, groups, sessions, cx) => {
  const { next, focus } = removeProjectTab(projectKey, key);
  if (focus !== null) {
    focusProjectTab(projectKey, focus, groups, sessions, cx);
    return;
  }
  const group = groups.find((g) => g.key === projectKey);
  if (group && projectTabList(next, projectKey).entries.length === 0)
    newTop(group, true);
};
var activeProjectKey = (groups, sessions, synced) => {
  const pageKey = projectPageKey();
  if (pageKey !== null)
    return pageKey;
  if (viewMode() === "space")
    return null;
  const { tabs, focused: target } = synced ?? {
    tabs: readProjectTabs(),
    focused: focusedVibestSession(groups, sessions, panes2())
  };
  if (target !== null)
    return target.group.key;
  const tab = activeFocus()?.tab;
  return findProjectForSession(tabs, tabSessionRef(tab ?? "", groups)) ?? selected(groups)?.group.key ?? null;
};
var switchRecentTab = (groups, sessions, cx) => {
  const projectKey = activeProjectKey(groups, sessions);
  if (projectKey !== null) {
    const prev = previousProjectTab(readProjectTabs(), projectKey);
    if (prev !== null) {
      focusProjectTab(projectKey, prev, groups, sessions, cx);
      return;
    }
  }
  const key = recentProjects(groups)[viewMode() === "space" ? 0 : 1];
  const g = groups.find((group) => group.key === key);
  if (g)
    openProject(g, cx);
};
var selectTabIndex = (index, groups, sessions, cx) => {
  const projectKey = activeProjectKey(groups, sessions);
  if (projectKey !== null) {
    const entry = projectTabAtIndex(readProjectTabs(), projectKey, index);
    if (entry !== null)
      focusProjectTab(projectKey, entry, groups, sessions, cx);
    return;
  }
  const space = spaces4().find((s) => s.active && !isProjectSpace(s.id));
  const tab = space?.tabs[index - 1];
  if (tab) {
    showTabs();
    run2("tab.select", { id: tab.id });
  }
};
var closeActiveTab = (groups, sessions, cx) => {
  if (viewMode() === "hub" || viewMode() === "first")
    return;
  if (viewMode() === "space") {
    run2("tab.close");
    return;
  }
  if (recentlyClosedPanel())
    return;
  if (isPanelFocused() && closeActivePanelTab()) {
    markPanelClosedNow();
    return;
  }
  const mode = panelMode(liveLayout());
  if (projectPageKey() !== null && mode !== "panel")
    return closeStartTab(groups, cx);
  if (!tabInFront(activeFocus(), mode))
    return;
  if (focusedVibestSession(groups, sessions, panes2()) !== null)
    return;
  const terminal = openTerminals(groups).find((t) => t.active);
  if (terminal) {
    run2("tab.close", { id: terminal.tabId });
    return;
  }
  const projectKey = activeProjectKey(groups, sessions);
  if (projectKey !== null) {
    const list = projectTabList(readProjectTabs(), projectKey);
    if (list.activeKey !== null)
      closeCurrentProjectTab(projectKey, list.activeKey, groups, sessions, cx);
  }
};
var bring = (terminal, s, focus, moving, cx) => {
  moving.add(terminal);
  moveIntoProject(terminal, s, cx);
  if (focus)
    focusWhenShown(terminal, s, cx);
  cx.timer.after(FOCUS_MS * FOCUS_TRIES, () => moving.delete(terminal));
};
var keepSpaces = (groups, moving, cx) => {
  const placedSessions = groups.flatMap((g) => g.sessions.flatMap((s) => s.address === null ? [] : [
    {
      terminal: s.address,
      projectId: s.session.projectId,
      title: nativeTabTitle(s, g.tops),
      projectLabel: fullName(g),
      session: s
    }
  ]));
  for (const step of spaceUpkeep(spaces4(), panes2(), placedSessions)) {
    if (step.kind === "rename-space")
      run2("space.rename", { id: step.id, name: step.name });
    else if (step.kind === "rename-tab")
      run2("tab.rename", { id: step.id, name: step.name });
    else if (step.kind === "close-space")
      run2("space.close", { id: step.id });
    else if (!moving.has(step.terminal)) {
      const s = placedSessions.find((p) => p.terminal === step.terminal)?.session;
      if (s !== undefined)
        bring(step.terminal, s, activeFocus()?.terminal === step.terminal, moving, cx);
    }
  }
};
var followHeld = (groups, moving, cx) => {
  const held = heldConversation();
  const group = groups.find((g) => g.key === held?.key);
  if (!held || !group || hubPage() !== null)
    return;
  const next = afterHeld(group, held.session, (terminal) => paneOf(terminal)?.tab, activeTab(spaces4()));
  if (next === "start")
    newTop(group, false, held.session.environmentId);
  else if (next?.here)
    showMain(next.terminal, group, next.session, cx);
  else if (next && !moving.has(next.terminal))
    bring(next.terminal, next.session, true, moving, cx);
};
var followStart = (groups) => {
  const start = startRequest();
  const group = groups.find((g) => g.key === start?.key);
  if (!start || !group)
    return start;
  const next = startAmong(start, startPlaces(group));
  if (JSON.stringify(next) !== JSON.stringify(start))
    setStart(next);
  return next;
};
var followProjects = (groups, moving, cx) => {
  keepSpaces(groups, moving, cx);
  const start = followStart(groups);
  for (const group of groups) {
    const next = afterStart(group, start, (terminal) => paneOf(terminal) !== undefined);
    if (next)
      showMain(next.terminal, group, next.session, cx);
  }
  followHeld(groups, moving, cx);
};
var followNavigation = (groups, { sessions, note }, page) => {
  if (checking2())
    return;
  const allSpaces = spaces4();
  const tab = activeTab(allSpaces);
  const covered = hubPage() !== null || Boolean(shared9(SIGNAL.startAsked));
  const next = page.follow({
    tab,
    spaces: allSpaces,
    page: mainPage(),
    homeKey: projectHomeKey(),
    covered,
    groups,
    note
  });
  if (next.page === null)
    showTabs();
  else if (next.page)
    setStart(next.page);
  if (next.start)
    newTop(next.start, false);
  if (shared9(SIGNAL.startAsked) && feed.listed.note === "")
    setShared7(SIGNAL.startAsked, null);
  const project = { [MAIN]: next.child, [RIGHT_STACK]: panelChild(readPanel().active) };
  for (const step of layoutSteps(liveLayout(), VIEW_CHILD.get(viewMode()), project))
    run2("layout.select", step);
  if (covered)
    return;
  const terminal = openTerminals(groups).find((t) => t.active);
  const front = terminal ? null : focusedVibestSession(groups, sessions, panes2());
  const projectKey = terminal?.projectKey ?? front?.group.key;
  const space = next.child === "terminals" ? allSpaces.find((s) => s.active) : undefined;
  page.shown = shownAfter(page.shown, space, tab, projectKey, front?.session ?? null);
  const shownTab = page.shown?.tabId ?? null;
  if ((shared9(SIGNAL.shownTab) ?? null) !== shownTab)
    setShared7(SIGNAL.shownTab, shownTab);
};

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
var CONTEXT_ACTION_KEY = SIGNAL.contextAction;
var FILES_ACTION_KEY = SIGNAL.filesAction;
var STOP_PENDING_KEY = SIGNAL.stopPending;
var ARCHIVE_PENDING_KEY = SIGNAL.archivePending;
var openContextMenu = (items, subject) => {
  if (items.length === 0)
    return;
  openMenu({
    mod: "vibest-context-menu",
    kind: "popup",
    width: CONTEXT_MENU_WIDTH,
    height: contextMenuHeight(items),
    at: "pointer",
    props: { items, subject }
  });
};
var findSessionTerminal = (all, sessionId, address = null) => all.find((t) => address !== null && t.address === address || t.labels?.["vibest.session"] === sessionId);
var terminalEntry = (term) => term ? { address: term.address, pinned: isPinned(term) } : null;
var sessionTerminal = (sessionId) => terminalEntry(findSessionTerminal(terminals2(), sessionId));
var openProjectContextMenu = (group, loneAgent) => {
  const isMac = window3()?.platform === "macos";
  const color = viewState.projectMarks.get()[group.key]?.color ?? null;
  const soleSession = loneAgent === null ? null : {
    key: loneAgent.key,
    environmentId: loneAgent.environmentId,
    sessionId: loneAgent.sessionId,
    title: loneAgent.title,
    running: loneAgent.entry.running,
    closable: loneAgent.closable,
    terminal: sessionTerminal(loneAgent.sessionId)
  };
  openContextMenu(projectContextItems({ group, isMac, color, soleSession }), projectName(group));
};
var openTopbarTabContextMenu = (tab, title, spaceTabCount = 0) => {
  const terminal = tab.kind === "session" ? sessionTerminal(tab.sessionId) : null;
  openContextMenu(topbarTabContextItems({ tab, spaceTabCount, terminal }), title);
};
var openTerminalRowMenu = ({ shell, pinned, title }) => {
  const tab = { kind: "space-tab", tabId: shell.tabId, spaceId: shell.spaceId };
  openContextMenu(topbarTabContextItems({ tab, spaceTabCount: 0, terminal: { address: shell.terminal, pinned } }), title);
};
var confirmStop = (cx) => {
  const raw = shared10(STOP_PENDING_KEY);
  setShared8(STOP_PENDING_KEY, null);
  if (raw)
    stopSessions(JSON.parse(String(raw)), cx);
};
var stopSessions = (refs, cx) => {
  cx.spawn(async () => {
    for (const ref of refs) {
      await stopSession(ref).catch(() => {
        notify2({ title: "Couldn't stop the session", level: "error" });
      });
    }
  });
};
var confirmArchiveWith = (pending, props) => {
  setShared8(ARCHIVE_PENDING_KEY, JSON.stringify(pending));
  openOverlay3({
    mod: "confirm",
    kind: "dialog",
    width: DIALOG_WIDTH,
    height: 240,
    props: { ...props, command: { name: "vibest-sidebar.confirm-session-archive" } }
  });
};
var askArchive = (groups, sessions, ref) => {
  const session = sessions.find((s) => sameSession(s.session, ref));
  if (!session)
    return;
  const member = groups.flatMap((g) => g.members).find((m) => m.environmentId === ref.environmentId && m.project.project.projectId === session.session.projectId);
  const repositories = hasRepositories(member ?? null);
  const ownWorktree = hasOwnWorktree(session, member?.project.project.directory, repositories);
  const helpers = agentTree(sessions, ref).map((row) => row.session);
  confirmArchiveWith({
    environmentId: ref.environmentId,
    sessionId: ref.sessionId,
    name: session.session.title || "this session",
    ownWorktree,
    yes: false
  }, archivePrompt(session, ownWorktree && !worksInFolderOfPerson(session, sessions), repositories, helpers));
};
var confirmSessionArchive = (cx) => {
  const raw = shared10(ARCHIVE_PENDING_KEY);
  setShared8(ARCHIVE_PENDING_KEY, null);
  if (!raw)
    return;
  const pending = JSON.parse(String(raw));
  const { name, ownWorktree, yes } = pending;
  cx.spawn(async () => {
    try {
      const answer = await archiveSession(pending, yes ? { yes } : {});
      if (answer === null)
        return;
      const note = archiveNote(answer, ownWorktree);
      notify2({ title: `Archived ${name}`, body: note.detail, level: note.warning ? "warning" : "info" });
    } catch (error) {
      if (!yes && error instanceof VibestdError && error.tag === "SessionArchiveRefused") {
        confirmArchiveWith({ ...pending, yes: true }, archiveRefusedPrompt(name, error.message));
        return;
      }
      notify2({ title: `Couldn't archive ${name}`, level: "error" });
    }
  });
};
var copyToClipboard = async (text) => {
  if (window3()?.platform === "macos") {
    await exec("sh", ["-c", 'printf %s "$1" | pbcopy', "copy", text]);
    return;
  }
  await exec("sh", [
    "-c",
    'if command -v wl-copy >/dev/null 2>&1; then printf %s "$1" | wl-copy; elif command -v xclip >/dev/null 2>&1; then printf %s "$1" | xclip -selection clipboard; fi',
    "copy",
    text
  ]);
};
var processContextAction = (groups, sessions, cx) => {
  const raw = shared10(CONTEXT_ACTION_KEY);
  if (!raw)
    return;
  setShared8(CONTEXT_ACTION_KEY, null);
  let action = null;
  try {
    action = JSON.parse(String(raw));
  } catch {
    return;
  }
  if (!action)
    return;
  switch (action.kind) {
    case "start-task": {
      const group = groups.find((g) => g.key === action.projectKey);
      if (group) {
        if (action.environmentId === null)
          startProjectTask(group, cx);
        else
          openSessionOrStart(group, { session: null, environmentId: action.environmentId, fresh: true }, cx);
      }
      return;
    }
    case "start-agent":
      requestNewAgent(cx, action.projectKey, action.place, action.harness);
      return;
    case "start-terminal":
      requestNewTerminal(cx, action.projectKey, action.place);
      return;
    case "stop-session": {
      const agents = runningAgents(sessions, action.session);
      if (agents.length === 0)
        return stopSessions([action.session], cx);
      setShared8(STOP_PENDING_KEY, JSON.stringify([...agents.map((s) => s.session), action.session].map(({ environmentId, sessionId }) => ({
        environmentId,
        sessionId
      }))));
      const title = sessions.find((s) => sameSession(s.session, action.session))?.session.title || "this session";
      const names = nameList(agents.map((s) => s.session.title || s.session.sessionId));
      openOverlay3({
        mod: "confirm",
        kind: "dialog",
        width: DIALOG_WIDTH,
        height: 185,
        props: {
          title: confirmTitle("Stop", title),
          detail: `${agents.length === 1 ? "1 agent it started is" : `${agents.length} agents it started are`} still running${names ? `: ${names}` : ""}. They stop too; a message resumes any of them.`,
          command: { name: "vibest-sidebar.confirm-stop" }
        }
      });
      return;
    }
    case "archive-session":
      return askArchive(groups, sessions, action.session);
    case "copy-text": {
      const text = action.text;
      cx.spawn(async () => {
        await copyToClipboard(text).catch(() => {
          return;
        });
      });
      return;
    }
    case "open-finder": {
      const path = action.path;
      const args = action.reveal ? ["-R", path] : [path];
      cx.spawn(async () => {
        await exec("open", args).catch(() => {
          return;
        });
      });
      return;
    }
    case "open-session": {
      const group = groups.find((g) => g.key === action.projectKey);
      const session = sessions.find((s) => sameSession(s.session, action.session));
      if (group && session)
        openAgentTerminal(group, session, action.hasPlace, cx);
      return;
    }
    case "close-project-tab":
      closeCurrentProjectTab(action.projectKey, action.tabKey, groups, sessions, cx);
      return;
    default:
      return;
  }
};

// apps/vibest-herdr-app-layout/src/shared/key-copy.ts
import { props } from "herdr";
var isKeyCopy = () => {
  const given = props() ?? {};
  return given.keys === true;
};

// apps/vibest-herdr-app-layout/src/shared/switcher-signal.ts
import { openOverlay as openOverlay4, run as run4, setShared as setShared9, shared as shared11 } from "herdr";
var SWITCHER_HEIGHT = 240;
var switcherSteps = () => Number(shared11(SIGNAL.switcherSteps) ?? 0) || 0;
var stepSwitcher = (by) => setShared9(SIGNAL.switcherSteps, String(switcherSteps() + by));
var openSwitcher = (by) => {
  openOverlay4({
    mod: "vibest-switcher",
    kind: "window",
    frame: "none",
    width: 1,
    height: SWITCHER_HEIGHT,
    props: { back: by < 0 }
  });
};
var SWITCHER_CLOSED = "switcher-closed:";

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/first-start.ts
import { closeOverlay, openOverlay as openOverlay5 } from "herdr";

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/first-popup.ts
class FirstPopup {
  host;
  talked = null;
  answered = false;
  asked = false;
  welcomed = false;
  shown = null;
  constructor(host) {
    this.host = host;
  }
  get over() {
    return this.talked === true && this.shown === null;
  }
  get covers() {
    return this.talked === false || this.shown !== null;
  }
  suspend() {
    if (this.shown === null)
      return;
    this.host.close(this.shown);
    this.shown = null;
    this.welcomed = false;
  }
  follow({ vibest, popup, page }) {
    if (vibest === "ready" && !this.asked) {
      this.asked = true;
      this.host.askTalked((talked) => {
        this.talked = talked;
        this.answered = true;
      });
    }
    if (popup && !this.welcomed && page !== "last-project") {
      this.welcomed = true;
      this.shown = this.host.open();
    }
    const tooOld = vibest === "layout-old" || vibest === "vibest-old";
    if (this.shown === null || this.talked !== true && !tooOld)
      return;
    this.host.close(this.shown);
    this.shown = null;
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/first-start.ts
var POPUP_WIDTH = DIALOG_WIDTH;

class FirstStartFollower {
  cx;
  popup;
  opened = false;
  openedBefore = false;
  constructor(cx) {
    this.cx = cx;
    this.popup = new FirstPopup({
      open: () => openOverlay5({ mod: "vibest-first-start", kind: "dialog", modal: true, width: POPUP_WIDTH }),
      close: closeOverlay,
      askTalked: (answered) => {
        cx.spawn(async (task) => {
          answered(await everTalked().catch(() => null));
          task.notify();
        });
      }
    });
  }
  suspend() {
    this.popup.suspend();
  }
  follow(groups, state) {
    const middle = inTheMiddle();
    if (this.popup.over && middle === "terminal") {
      this.opened = false;
      return;
    }
    const start = firstStartNow(state, middle, { talked: this.popup.talked });
    this.popup.follow(start);
    if (start.page !== "last-project") {
      this.opened = false;
      return;
    }
    const group = lastUsedProject(groups);
    if (this.opened || !group || !this.popup.answered)
      return;
    this.opened = true;
    if (this.popup.covers && !this.openedBefore)
      newTop(group, false, undefined, undefined, true);
    else
      openProject(group, this.cx);
    this.openedBefore = true;
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects-view.ts
import { h_flex as h_flex5, HoverCard, Input, v_flex as v_flex2 } from "gpui-base";
import { div as div5, svg as svg4 } from "gpui-kit";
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
var HIT_BOX = BUTTON_ICON_SM;
var INLINE_HIT_BOX = BUTTON_ICON_XS;
var CHROME_ICON = 16;
var INLINE_ICON = 14;
var icon = (name) => `mods/vibest-sidebar/${name}.svg`;
var makeIconButton = (t, id, name, label, action, size, radius, glyph, on) => button(id, label).size(size).flex_none().flex().items_center().justify_center().rounded(radius).when(on, (el) => el.bg(pressedColor(t))).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(glyph));
var iconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_SM, CARD_RADIUS, CHROME_ICON, on);

// apps/vibest-herdr-app-layout/src/shared/card.ts
var chevron = (shown) => svg3(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(BUTTON_SM_HEIGHT).px(BUTTON_SM_PAD_X).items_center().justify_center().rounded(CARD_RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(BODY).line_height(BODY_LINE).font_medium().text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.hover))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/machine-icons.ts
var LOCAL = "local";
var machineKinds = () => viewState.machineKinds.get();
var ICONS = {
  server: "server",
  desktop: "monitor",
  linux: "machine-linux",
  cloud: "machine-cloud",
  laptop: "machine-laptop",
  "mac-mini": "machine-mac-mini",
  "mac-studio": "machine-mac-studio"
};
var KIND_LABELS = {
  server: "Server",
  cloud: "Cloud VM",
  linux: "Linux/WSL",
  desktop: "Desktop",
  laptop: "Laptop",
  "mac-mini": "Mini PC",
  "mac-studio": "Workstation"
};
var chosenKinds = () => viewState.machineIcons.get();
var chooseKind = (machine, kind) => {
  const name = machine ?? LOCAL;
  const rest = Object.entries(chosenKinds()).filter(([key]) => key !== name);
  viewState.machineIcons.set(Object.fromEntries(kind ? [...rest, [name, kind]] : rest));
};
var kindIcon = (kind) => icon(ICONS[kind]);
var detectedKind = (machine) => {
  const name = machine ?? LOCAL;
  return machineKinds()[name] ?? (name === LOCAL ? "desktop" : "server");
};
var machineIcon = (machine) => kindIcon(chosenKinds()[machine ?? LOCAL] ?? detectedKind(machine));

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex4 } from "gpui-base";
import { div as div4, image as image2 } from "gpui-kit";
var SIDEBAR_TILE = 18;
var TILE = SIDEBAR_TILE;
var LETTERS = 0.46;
var BADGE = 10;
var badged = (size, body, badge, ring, name) => div4().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div4().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));
var appTile = (mark, picture, badge, ring, name, size = TILE) => badged(size, picture === null ? tile(size, mark.color, div4().text_size(size * LETTERS).font_semibold().text_color("#ffffff").child(mark.text)) : tile(size, "#ffffff", image2(picture).size(size - 2).rounded(tileRadius(size) - 1)), badge, ring, name);
var spaceTile = (color, text) => h_flex4().size(TILE).flex_none().items_center().justify_center().rounded(tileRadius(TILE)).bg(`${color}29`).text_size(TILE * LETTERS).font_semibold().text_color(color).child(text);

// apps/vibest-herdr-app-layout/src/shared/sidebar-row.ts
var isLightBackground = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var SIDEBAR_ROW = 32;
var SIDEBAR_SUB_ROW = 28;
var SIDEBAR_RADIUS = 10;
var SIDEBAR_INSET = 0;
var SIDEBAR_PAD = 8;
var SIDEBAR_GAP = 4;
var SIDEBAR_HEADER = SIDEBAR_ROW;
var SIDEBAR_CARD_RADIUS = 12;
var sidebarHover = (t) => isLightBackground(t) ? `${t.background}ab` : t.hover;
var sidebarGroupFill = (t) => isLightBackground(t) ? "#0000000b" : t.hover;
var sidebarSelectedFill = (t) => isLightBackground(t) ? t.background : "#ffffff1f";
var sidebarSelectedInk = (t) => isLightBackground(t) ? "#000000" : t.foreground;
var sidebarRow = (t, el, on, hover = sidebarHover(t)) => el.rounded(SIDEBAR_RADIUS).when(on, (s) => s.bg(sidebarSelectedFill(t)).when(isLightBackground(t), (lit) => lit.shadow_sm())).when(!on, (s) => s.hover((h) => h.bg(hover)));

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/row-card.ts
var CARD_DELAY = 500;
var CARD_STAY = 300;
var CARD_SWITCH = 350;
var NO_CARD = { open: null, shown: false, pending: null, clicked: null };
var rowEntered = (card, id) => {
  if (card.clicked === id)
    return card;
  if (card.open === id)
    return { ...card, pending: null, clicked: null };
  if (card.open !== null && card.shown)
    return { ...card, pending: id, clicked: null };
  return { open: id, shown: false, pending: null, clicked: null };
};
var rowLeft = (card, id) => {
  if (card.pending === id)
    return { ...card, pending: null };
  if (card.open === id && !card.shown)
    return { ...card, open: null };
  return card;
};
var cardShown = (card, id) => card.open === id ? { ...card, shown: true } : card;
var cardEntered = (card, id) => card.open === id ? { ...card, shown: true, pending: null } : card;
var cardSwitch = (card, id) => card.pending === id ? { open: id, shown: false, pending: null, clicked: null } : card;
var cardExpired = (card, id) => {
  if (card.open !== id)
    return card;
  if (card.pending !== null)
    return { open: card.pending, shown: false, pending: null, clicked: null };
  return { ...card, open: null, shown: false };
};
var cardClosed = (card) => ({
  open: null,
  shown: false,
  pending: null,
  clicked: card.open ?? card.clicked
});
var sidebarLeft = (card) => ({ ...card, clicked: null });

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects-view.ts
var CARD_WIDTH = 304;
var FOLDED_ROWS_MAX = 374;
var ROW_CARD_WIDTH = 240;
var PLACE_MAX = 88;
var FRAME_BORDER = 1;
var FRAME_LEFT = 16;
var FRAME_END = 3;
var FRAME_SPACE = 2;
var rowName = (row) => {
  if (row.kind === "project")
    return controlName("Project", projectName(row.group));
  if (row.kind === "terminal")
    return controlName(row.title, undefined, row.label);
  return harnessTitle(sessionName(row, row.label), row.harness === null ? null : harnessVisual(row.harness, []));
};
var placed3 = (glyph) => h_flex5().size(SIDEBAR_TILE).flex_none().items_center().justify_center().child(glyph);

class ProjectsView {
  t;
  ui;
  constructor(t, ui) {
    this.t = t;
    this.ui = ui;
  }
  button(id, name, on, onClick, hover = sidebarHover(this.t)) {
    return button(id, name).h(SIDEBAR_ROW).px(SIDEBAR_PAD).gap(8).items_center().flex_none().map((el) => sidebarRow(this.t, el, on, hover)).cursor_pointer().on_click((_, cx) => {
      this.ui.closeCard(cx);
      onClick(cx);
    });
  }
  row(id, name, on, onClick, hover) {
    return this.button(id, name, on, onClick, hover).mx(SIDEBAR_INSET).on_hover(this.ui.hover(id));
  }
  title(text, on, strong = on) {
    const ink = on ? sidebarSelectedInk(this.t) : strong || isLight(this.t) ? this.t.foreground : this.t.muted;
    return div5().flex_1().min_w(0).truncate().text_size(BODY).text_color(ink).child(text);
  }
  mark(g, badge, ring, status) {
    return this.ui.tiles.tile(g, badge, ring, status);
  }
  surface(width) {
    const t = this.t;
    return v_flex2().w(width).rounded(SIDEBAR_CARD_RADIUS).border(1).border_color(t.border).bg(t.popover).shadow_md();
  }
  withCard(id, trigger, card) {
    if (this.ui.editingKey !== null)
      return trigger;
    return HoverCard.new(`card-${id}`).anchor("left_center").open_delay(CARD_DELAY).close_delay(CARD_STAY).trigger(trigger).content(this.ui.lastHovered === id ? card().on_hover(this.ui.hoverCard(id)) : div5());
  }
  renameField() {
    const t = this.t;
    return h_flex5().flex_1().min_w(0).h(SIDEBAR_ROW - 4).px(6).items_center().rounded(RADIUS).border_1().border_color(t.input).bg(t.background).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_mouse_down("right", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => cx.stop_propagation()).on_key_down((e, cx) => {
      if (e.key !== "escape")
        return;
      cx.stop_propagation();
      this.ui.cancelRename(cx);
    }).child(Input.new(this.ui.renameInput).accessibility_label("Name").flex_1().min_w(0).h_full().text_size(BODY).text_color(t.foreground));
  }
  program(row) {
    if (row.kind === "terminal")
      return [row.shell.program];
    return row.harness === null ? [] : [harnessVisual(row.harness, []).label];
  }
  tile(row) {
    return thingTile(row.kind === "terminal" ? "shell" : harnessVisual(row.harness ?? "", []).icon, SIDEBAR_TILE);
  }
  rowCard(row, pinnedFrom) {
    const t = this.t;
    return this.surface(ROW_CARD_WIDTH).px(14).py(10).text_size(META).text_color(t.muted).child(div5().text_size(BODY).font_medium().text_color(t.foreground).child(row.title)).when(pinnedFrom !== null, (el) => el.child(h_flex5().gap(8).py(2).items_center().child(this.ui.tiles.tile(pinnedFrom, null, t.popover, undefined, SIDEBAR_TILE)).child(div5().flex_1().min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(row.projectLabel)))).child(div5().child([...this.program(row), environmentName(row)].join(" · "))).when(row.down !== null, (el) => el.child(div5().child(row.down)));
  }
  filled(el, row, place = null) {
    if (row.kind === "session" && this.ui.editingKey === row.key && this.ui.renameInput !== null) {
      return el.child(this.tile(row)).child(this.renameField());
    }
    const label = statusText(this.t, row.status);
    return el.on_mouse_down("right", (_e, cx) => {
      cx.stop_propagation();
      this.ui.closeCard(cx);
      if (row.kind === "terminal")
        openTerminalRowMenu(row);
      else
        openTopbarTabContextMenu(row, row.controlName);
    }).child(this.tile(row)).child(this.title(row.title, row.active)).when(place !== null, (line) => line.child(div5().flex_none().max_w(PLACE_MAX).truncate().text_size(META).text_color(isLight(this.t) ? this.t.muted : this.t.dim).child(place))).when(label !== null, (line) => line.child(label)).when(row.down !== null, (line) => line.opacity(0.6));
  }
  newMenu(g) {
    return (cx) => {
      this.ui.closeCard(cx);
      openProjectNewMenu(g, undefined, "pointer", true);
    };
  }
  starts(g) {
    const t = this.t;
    const item = (id, name, glyph, word, onClick) => actionPill(t, id, name, h_flex5().gap(INLINE_GAP_TIGHT).items_center().justify_center().child(svg4(icon(glyph)).size(INLINE_ICON).flex_none().text_color(t.muted)).child(div5().child(word)), false, false, onClick).flex_1().min_w(0).px(6);
    return h_flex5().w_full().px(6).pb(6).gap(INLINE_GAP).child(item(`new-session-${g.key}`, "New agent", "plus", "Agent", this.newMenu(g))).child(item(`new-terminal-${g.key}`, "New terminal", "terminal", "Terminal", (cx) => this.ui.startTerminal(g, cx))).child(item(`start-with-task-${g.key}`, "Start with a task", "square-pen", "Task", (cx) => this.ui.startTask(g, cx)));
  }
  foldedList(g, rows) {
    return this.surface(CARD_WIDTH).rounded(SIDEBAR_RADIUS).child(v_flex2().id("folded-rows").flex_none().p(4).gap(SIDEBAR_GAP).max_h(FOLDED_ROWS_MAX).overflow_y_scroll().children(withControlNames(rows, rowName).map((row) => this.filled(this.button(`folded-${row.key}`, row.controlName, row.active, (cx) => this.ui.openRow(row, cx), this.t.hover), row, otherComputer(row))))).child(this.starts(g));
  }
  card(g, agent) {
    const t = this.t;
    const card = projectCard(g, home2());
    const active = relativeTime(card.lastActive, Date.now());
    const when = active === "now" ? "Active now" : `Active ${active} ago`;
    const tone = agentStatusColor(t, projectStatus(g.sessions, 0));
    return this.surface(CARD_WIDTH).child(v_flex2().w_full().p(10).gap(8).child(h_flex5().gap(8).items_center().child(this.mark(g, null, t.popover)).child(div5().flex_1().min_w(0).truncate().text_size(BODY).font_medium().text_color(t.foreground).child(fullName(g))).when(card.status !== null, (el) => el.child(div5().flex_none().text_size(META).text_color(tone).child(card.status)))).children(card.places.map((place) => h_flex5().gap(8).items_center().child(placed3(svg4(machineIcon(place.iconMachine)).size(INLINE_ICON).flex_none().text_color(t.muted))).child(div5().flex_none().text_size(BODY).text_color(t.foreground).child(place.machine)).child(div5().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child(place.folder)))).when(agent !== null, (el) => el.child(h_flex5().gap(8).items_center().child(placed3(this.tile(agent))).child(div5().flex_1().min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(agent.title)).children(this.program(agent).map((name) => div5().flex_none().text_size(META).text_color(t.muted).child(name))))).when((agent?.down ?? null) !== null, (el) => el.child(div5().text_size(META).text_color(t.muted).child(agent.down))).child(div5().pt(8).border_t(1).border_color(t.border).text_size(META).text_color(t.muted).child([card.agents, ...active === "" ? [] : [when]].join(" · ")))).child(this.starts(g));
  }
  frame(framed, row) {
    const t = this.t;
    if (!framed)
      return row;
    return v_flex2().flex_none().mx(SIDEBAR_INSET).rounded_t(SIDEBAR_RADIUS).border_t(FRAME_BORDER).border_l(FRAME_BORDER).border_r(FRAME_BORDER).border_color(t.border).bg(sidebarGroupFill(t)).child(row);
  }
  project(line) {
    const t = this.t;
    const ui = this.ui;
    const { group: g, index, fold, framed, active: on } = line;
    const id = `group-${g.key}`;
    const label = statusText(t, line.status);
    const title = this.title(fullName(g), on, true);
    const down = line.loneAgent?.down ?? null;
    const open = (cx) => {
      if (fold !== null)
        ui.fold(g.key, fold === "open");
      else if (line.loneAgent)
        ui.openRow(line.loneAgent, cx);
      else
        openProject(g, cx);
    };
    const editingSole = line.loneAgent !== null && ui.editingKey === line.loneAgent.key && ui.renameInput !== null;
    const row = this.row(id, line.controlName, on, open, !isLight(t) && framed ? hoverOnGround(t) : sidebarHover(t)).when(down !== null, (el) => el.opacity(0.6)).when(framed, (el) => el.mx(-FRAME_BORDER).mt(-FRAME_BORDER)).on_mouse_down("right", (_e, cx) => {
      cx.stop_propagation();
      ui.closeCard(cx);
      openProjectContextMenu(g, line.loneAgent);
    }).child(this.mark(g, null, on ? sidebarSelectedFill(t) : t.chrome));
    if (editingSole)
      return this.frame(framed, row.child(this.renameField()));
    const titled = row.child(fold === null ? title : h_flex5().flex_1().min_w(0).gap(INLINE_GAP_TIGHT).items_center().child(title.flex_initial()).child(chevron(fold === "open").text_color(t.muted)));
    const withCard = (trigger) => this.frame(framed, this.withCard(id, trigger, () => line.folded.length > 0 ? this.foldedList(g, line.folded) : this.card(g, line.loneAgent)));
    if (ui.hints && index < 9) {
      return withCard(titled.child(div5().flex_none().text_size(META).text_color(t.dim).child(`⌃${index + 1}`)));
    }
    return withCard(titled.when(label !== null, (el) => el.child(label)));
  }
  line(row, pinnedFrom) {
    const id = `row-${row.key}`;
    const framed = pinnedFrom === null;
    const hover = !isLight(this.t) && framed ? hoverOnGround(this.t) : sidebarHover(this.t);
    const line = this.row(id, row.controlName, row.active, (cx) => this.ui.openRow(row, cx), hover);
    return this.withCard(id, this.filled(line.when(framed, (el) => el.h(SIDEBAR_SUB_ROW).mx(0).pr(SIDEBAR_PAD - FRAME_END)), row), () => this.rowCard(row, pinnedFrom));
  }
  member(row, last) {
    const t = this.t;
    return v_flex2().flex_none().mx(SIDEBAR_INSET).mt(-SIDEBAR_GAP).pt(SIDEBAR_GAP).pl(FRAME_LEFT - FRAME_BORDER).pr(FRAME_END - FRAME_BORDER).border_l(FRAME_BORDER).border_r(FRAME_BORDER).border_color(t.border).bg(sidebarGroupFill(t)).when(last, (el) => el.pb(FRAME_END - FRAME_BORDER).mb(FRAME_SPACE).border_b(FRAME_BORDER).rounded_b(SIDEBAR_RADIUS)).child(this.line(row, null));
  }
  hubRow(page, label, on, count, loud) {
    const t = this.t;
    return this.row(`hub-${page}`, label, on, () => showHub(page)).child(placed3(svg4(icon(page)).size(CHROME_ICON).flex_none().text_color(on ? sidebarSelectedInk(t) : t.muted))).child(this.title(label, on, true)).when(count > 0, (el) => el.child(div5().flex_none().text_size(META).text_color(loud ? t.foreground : t.dim).when(loud, (s) => s.font_medium()).child(String(count))));
  }
  heading(text) {
    return h_flex5().h(SIDEBAR_HEADER).mx(SIDEBAR_INSET).pl(SIDEBAR_PAD).pr(5).flex_none().items_center().text_size(META).text_color(this.t.muted).gap(8).child(div5().flex_none().text_size(META).font_medium().text_color(this.t.muted).child(text));
  }
  addRow() {
    return this.row("project-add", "Add project", false, () => this.ui.addProject()).child(placed3(svg4(icon("plus")).size(CHROME_ICON).flex_none().text_color(this.t.muted))).child(div5().text_size(BODY).text_color(this.t.muted).child("Add project"));
  }
  list({ pinned, projects }, connected) {
    const named = withControlNames([...pinned, ...projects], rowName);
    const groups = new Map(projects.flatMap((row) => row.kind === "project" ? [[row.group.key, row.group]] : []));
    const rows = named.map((row, at) => {
      if (row.kind === "project")
        return this.project(row);
      if (at < pinned.length)
        return this.line(row, groups.get(row.projectKey) ?? null);
      return this.member(row, (named[at + 1]?.kind ?? "project") === "project");
    });
    const empty = rows.length === 0 && connected ? [this.addRow()] : [];
    return {
      pinned: pinned.length === 0 ? [] : [this.heading("Pinned"), ...rows.slice(0, pinned.length)],
      projects: [
        this.heading("Projects").child(div5().flex_1()).child(iconButton(this.t, "project-new", "plus", "Add project", () => this.ui.addProject())),
        ...empty,
        ...rows.slice(pinned.length)
      ]
    };
  }
}

// packages/state/src/archive-failure.ts
var archiveFailure = (label) => `Couldn't archive the project on ${label ?? "this computer"}`;
var archiveOffer = (force, refused) => !force && refused.tag === "ProjectArchiveRefused" && refused.reason?.type === "live_sessions" ? "confirm" : "failure";

// packages/state/src/sidebar-rows.ts
var leadStatus = (started, lead) => {
  const helperStatuses = agentsUnder(started, lead.session).map((row) => shownStatus(row.session));
  if (helperStatuses.includes("blocked"))
    return "blocked";
  const own = shownStatus(lead);
  if (own !== "idle" && own !== "unknown")
    return own;
  return helperStatuses.includes("working") ? "working" : "idle";
};
var sessionRows = ({ state, tabs, selected, pinnedTerminals }, group) => {
  const liveByKey = new Map(group.sessions.map((s) => [sessionTabKey(s.session), s]));
  const started = agentsByStarter(group.sessions);
  const shown = selected?.group.key === group.key ? selected.top : null;
  const shownKey = shown === null ? null : sessionTabKey(shown.session);
  return projectTabList(tabs, group.key).entries.flatMap((entry) => {
    const key = entryTabKey(entry);
    const live = liveByKey.get(key);
    if (live ? live.parent !== null : !entry.topLevel)
      return [];
    return [
      {
        kind: "session",
        key,
        projectKey: group.key,
        projectLabel: group.label,
        environmentId: entry.environmentId,
        sessionId: entry.sessionId,
        title: sessionTabLabel(entry, live?.session.title),
        label: environmentPlace(state, entry.environmentId).label,
        harness: live?.session.harness ?? null,
        status: live ? leadStatus(started, live) : "idle",
        active: key === shownKey,
        pinned: live !== undefined && live.address !== null && pinnedTerminals.has(live.address),
        closable: isClosableEntry(entry),
        down: environmentDown(state, entry.environmentId),
        entry
      }
    ];
  });
};
var terminalRows = ({ terminals, pinnedTerminals }, group) => terminals.flatMap((shell) => shell.projectKey === group.key ? [
  {
    kind: "terminal",
    key: `terminal:${shell.tabId}`,
    projectKey: group.key,
    projectLabel: group.label,
    environmentId: shell.member.environmentId,
    title: shell.title,
    label: shell.member.label,
    status: shell.status,
    active: shell.active,
    pinned: pinnedTerminals.has(shell.terminal),
    down: null,
    shell
  }
] : []);
var projectRows = (input, group, index) => {
  const agents = sessionRows(input, group);
  const shells = terminalRows(input, group);
  const rows = [...agents, ...shells];
  const selected = input.selected?.group.key === group.key;
  const project = { kind: "project", key: `project:${group.key}`, group, index };
  if (agents.length < 2 && shells.length === 0) {
    const loneAgent = agents[0] ?? null;
    const line = {
      ...project,
      fold: null,
      framed: false,
      status: loneAgent ? loneAgent.status : projectStatus(group.sessions, 0),
      active: selected,
      loneAgent,
      folded: []
    };
    return loneAgent?.pinned ? { pinned: [line], projects: [] } : { pinned: [], projects: [line] };
  }
  const pinned = rows.filter((row) => row.pinned);
  const own = rows.filter((row) => !row.pinned);
  const open = !input.foldedProjects.includes(group.key);
  const below = open ? own : own.filter((row) => row.active);
  const hidden = open ? [] : own.filter((row) => !row.active);
  return {
    pinned,
    projects: [
      {
        ...project,
        fold: own.length === 0 ? null : open ? "open" : "folded",
        framed: below.length > 0,
        status: loudest(hidden.map((row) => row.status)),
        active: selected && !rows.some((row) => row.active),
        loneAgent: null,
        folded: open ? [] : own
      },
      ...below
    ]
  };
};
var sidebarRows = (input) => {
  const groups = input.groups.map((group, index) => projectRows(input, group, index));
  return { pinned: groups.flatMap((g) => g.pinned), projects: groups.flatMap((g) => g.projects) };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects.ts
import { InputState } from "gpui-base";
import { checking as checking3, focused as focused2, notify as notify3, openOverlay as openOverlay6, run as run5, setShared as setShared10, shared as shared12, terminals as terminals3 } from "herdr";

// packages/state/src/panel-data.ts
var environmentNote = (environments, m) => m.status === "needs_login" ? `${m.name} needs a login: run ${loginCommand(environments, m)}` : [m.name, m.status.replaceAll("_", " "), m.why ?? ""].filter((part) => part !== "").join(" · ");

// apps/vibest-herdr-app-layout/src/shared/away-line.ts
var offlineLine = (environments, computer) => computer.status === "needs_login" ? environmentNote(environments, computer) : `${computer.name} is disconnected.`;
var awayLine = (environments, environmentId) => {
  const computer = environments.find((each) => each.environmentId === environmentId && each.status !== "connected");
  return computer ? offlineLine(environments, computer) : null;
};

// apps/vibest-herdr-app-layout/src/shared/project-tile.ts
import { appHome as appHome2, exec as exec2 } from "herdr";
var ICONS2 = "cache/vibest-icons";
var COPY_FIRST = 'to=$1; shift; for f in "$@"; do [ -f "$f" ] || continue; ext=${f##*.}; mkdir -p "${to%/*}"; cmp -s "$f" "$to.$ext" || cp "$f" "$to.$ext"; printf %s "$ext"; exit 0; done';
var favicon = async (directory) => {
  const name = `${ICONS2}/${directory.replaceAll(/[^A-Za-z0-9]+/g, "_")}`;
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

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects.ts
var HINT_MS = 2000;

class Projects {
  hovered;
  cardOver;
  card;
  shownToken;
  switchToken;
  expireToken;
  hints;
  ctrlAt;
  selected;
  feed;
  cx;
  tiles;
  pendingArchiveKey = null;
  addedProject = null;
  editing = null;
  renameInput = null;
  renameFocused = false;
  init(cx) {
    this.hovered = null;
    this.cardOver = null;
    this.card = NO_CARD;
    this.shownToken = 0;
    this.switchToken = 0;
    this.expireToken = 0;
    this.hints = false;
    this.ctrlAt = null;
    this.tiles = new ProjectTiles(cx);
    this.pendingArchiveKey = null;
    this.addedProject = null;
    this.editing = null;
    this.renameFocused = false;
    this.renameInput = InputState.new();
    this.renameInput.on("focus", () => {
      this.renameFocused = true;
    });
    this.renameInput.on("submit", (_e, submitCx) => this.commitRename(submitCx));
    this.renameInput.on("blur", (_e, blurCx) => {
      if (this.renameFocused)
        this.cancelRename(blurCx);
    });
    this.feed = new SharedVibestState;
    this.cx = cx;
  }
  release() {
    this.renameInput?.release();
    this.renameInput = null;
    this.editing = null;
    this.renameFocused = false;
  }
  get editingKey() {
    return this.editing?.tabKey ?? null;
  }
  startRename(projectKey, tabKey, now) {
    if (viewState.foldedProjects.get().includes(projectKey))
      this.fold(projectKey, false);
    this.cardOver = null;
    this.card = cardClosed(this.card);
    this.renameFocused = false;
    this.editing = { projectKey, tabKey, now };
    this.cx.spawn(async (task) => {
      await task.sleep(0);
      const input = this.renameInput;
      if (this.editing?.tabKey !== tabKey || input === null)
        return;
      input.set_value(now);
      input.set_selected_range({ start: 0, end: now.length });
      input.focus();
      task.notify();
    });
  }
  liveTabsInput(groups = projectGroups2(this.feed.state)) {
    const state = this.feed.state;
    return {
      groups,
      pendingEnvironments: pendingEnvironments(state, this.feed.harnesses),
      downEnvironments: downEnvironments(state)
    };
  }
  commitRename(cx) {
    const editing = this.editing;
    const input = this.renameInput;
    if (editing === null || input === null)
      return;
    const typed = input.value().trim();
    this.editing = null;
    this.renameFocused = false;
    input.set_value("");
    input.blur();
    if (typed !== editing.now) {
      renameSessionTab(this.liveTabsInput(), editing.projectKey, editing.tabKey, typed === "" ? null : typed);
    }
    cx.notify();
  }
  cancelRename(cx) {
    if (this.editing === null)
      return;
    this.editing = null;
    this.renameFocused = false;
    this.renameInput?.set_value("");
    this.renameInput?.blur();
    cx.notify();
  }
  followRename() {
    const raw = shared12(SIGNAL.renameSession);
    if (!raw)
      return;
    setShared10(SIGNAL.renameSession, null);
    let parsed;
    try {
      parsed = JSON.parse(String(raw));
    } catch {
      return;
    }
    if (parsed.projectKey && parsed.tabKey) {
      this.startRename(parsed.projectKey, parsed.tabKey, String(parsed.now ?? ""));
    }
  }
  addProject() {
    openOverlay6({
      mod: "vibest-add-project",
      kind: "dialog",
      width: COMMAND_DIALOG_WIDTH,
      height: 656
    });
  }
  fold(projectKey, folded) {
    const others = viewState.foldedProjects.get().filter((key) => key !== projectKey);
    viewState.foldedProjects.set(folded ? [...others, projectKey] : others);
  }
  openRow(row, cx) {
    if (row.kind === "terminal")
      return openTerminal(row.shell);
    const state = this.feed.state;
    if (focusProjectTab(row.projectKey, row.entry, projectGroups2(state), state.sessions, cx))
      return;
    const live = state.sessions.find((s) => sameSession(s.session, row));
    const note = awayLine(state.environments, row.environmentId) ?? (live ? hiddenTerminalNote(state, live.session) : null);
    if (note)
      notify3({ title: note, level: "warning" });
  }
  startTerminal(group, cx) {
    this.closeCard(cx);
    startProjectTerminal(this.cx, group);
  }
  startTask(group, cx) {
    this.closeCard(cx);
    startProjectTask(group, cx);
  }
  followAdded(groups) {
    const raw = shared12(SIGNAL.addedProject);
    if (raw) {
      setShared10(SIGNAL.addedProject, null);
      try {
        const parsed = JSON.parse(String(raw));
        if (parsed.environmentId && parsed.projectId) {
          this.addedProject = { environmentId: parsed.environmentId, projectId: parsed.projectId };
        }
      } catch {}
    }
    if (this.addedProject === null)
      return;
    const { environmentId, projectId } = this.addedProject;
    const group = groups.find((g) => g.members.some((m) => m.environmentId === environmentId && m.project.project.projectId === projectId));
    if (!group)
      return;
    this.addedProject = null;
    openProjectOn(group, environmentId, this.cx);
  }
  archiveGroup(group, force = false) {
    this.cx.spawn(async (task) => {
      for (const member of group.members) {
        const refused = await archiveProject(member.project.project.projectId, member.environmentId, force).then(() => null, (err) => err);
        if (refused === null)
          continue;
        if (refused instanceof VibestdError && archiveOffer(force, refused) === "confirm") {
          this.pendingArchiveKey = group.key;
          openOverlay6({
            mod: "confirm",
            kind: "dialog",
            width: DIALOG_WIDTH,
            height: 185,
            props: {
              title: confirmTitle("Archive", fullName(group)),
              detail: "It still has live sessions. Archive them too?",
              command: { name: "vibest-sidebar.confirm-archive" }
            }
          });
        } else {
          notify3({ title: archiveFailure(member.label), level: "error" });
        }
        break;
      }
      if (projectPageKey() === group.key)
        showTabs();
      task.notify();
    });
  }
  command(name, cx) {
    const state = this.feed.state;
    const groups = projectGroups2(state);
    if (name.startsWith("archive:")) {
      const key = name.slice("archive:".length);
      const target = groups.find((g) => g.key === key);
      if (target)
        this.archiveGroup(target);
      return;
    }
    if (name === "confirm-archive") {
      const key = this.pendingArchiveKey;
      this.pendingArchiveKey = null;
      const target = key ? groups.find((g) => g.key === key) : undefined;
      if (target)
        this.archiveGroup(target, true);
      return;
    }
    if (name === "add-project")
      return this.addProject();
    if (name === "confirm-stop")
      return confirmStop(this.cx);
    if (name === "confirm-session-archive")
      return confirmSessionArchive(this.cx);
    if (name === "recent")
      return switchRecentTab(groups, state.sessions, cx);
    if (name === "close_start_panel_or_space_tab" || name === "close-tab")
      return closeActiveTab(groups, state.sessions, cx);
    if (name === "close-pane") {
      if (viewMode() === "hub" || viewMode() === "first")
        return;
      const terminal = focused2()?.terminal ?? null;
      if (viewMode() === "space" || !state.sessions.some((s) => s.address === terminal))
        run5("pane.close");
      return;
    }
    if (name.startsWith("project:")) {
      const group = groups[Number(name.slice("project:".length)) - 1];
      if (group)
        openProject(group, cx);
      return;
    }
    if (name.startsWith("tab:")) {
      const index = Number(name.slice("tab:".length));
      if (Number.isInteger(index))
        selectTabIndex(index, groups, state.sessions, cx);
    }
  }
  scheduleShown(id, delay = CARD_DELAY) {
    const token = ++this.shownToken;
    this.cx.timer.after(delay, (later) => {
      if (this.shownToken !== token || this.card.open !== id)
        return;
      if (this.hovered !== id && this.cardOver !== id)
        return;
      this.card = cardShown(this.card, id);
      later.notify();
    });
  }
  scheduleSwitch(id) {
    const token = ++this.switchToken;
    this.cx.timer.after(CARD_SWITCH, (later) => {
      if (this.switchToken !== token || this.card.pending !== id || this.hovered !== id)
        return;
      this.card = cardSwitch(this.card, id);
      this.scheduleShown(id, CARD_DELAY - CARD_SWITCH);
      later.notify();
    });
  }
  scheduleExpire(id) {
    const token = ++this.expireToken;
    this.cx.timer.after(CARD_STAY, (later) => {
      if (this.expireToken !== token || this.card.open !== id)
        return;
      if (this.hovered === id || this.cardOver === id)
        return;
      const promoted = this.card.pending;
      this.card = cardExpired(this.card, id);
      if (promoted !== null)
        this.scheduleShown(promoted, CARD_DELAY - CARD_STAY);
      later.notify();
    });
  }
  hover(id) {
    return (on, cx) => {
      if (this.editing !== null)
        return;
      if (on) {
        this.hovered = id;
        const prevOpen = this.card.open;
        this.card = rowEntered(this.card, id);
        if (this.card.open === id && prevOpen !== id)
          this.scheduleShown(id);
        else if (this.card.pending === id)
          this.scheduleSwitch(id);
      } else {
        if (this.hovered === id)
          this.hovered = null;
        const wasShown = this.card.open === id && this.card.shown;
        this.card = rowLeft(this.card, id);
        if (wasShown && this.cardOver !== id)
          this.scheduleExpire(id);
      }
      cx.notify();
    };
  }
  hoverCard(id) {
    return (on, cx) => {
      if (on) {
        this.cardOver = id;
        this.card = cardEntered(this.card, id);
      } else {
        if (this.cardOver === id)
          this.cardOver = null;
        if (this.card.open === id && this.hovered !== id)
          this.scheduleExpire(id);
      }
      cx.notify();
    };
  }
  get lastHovered() {
    return this.card.open;
  }
  closeCard(cx) {
    this.cardOver = null;
    this.card = cardClosed(this.card);
    cx.notify();
  }
  hoverSidebar(on) {
    if (!on)
      this.card = sidebarLeft(this.card);
  }
  watchCtrl(held, cx) {
    if (!held) {
      this.ctrlAt = null;
      if (this.hints) {
        this.hints = false;
        cx.notify();
      }
      return;
    }
    if (this.ctrlAt !== null)
      return;
    const at = Date.now();
    this.ctrlAt = at;
    this.cx.timer.after(HINT_MS, (later) => {
      if (this.ctrlAt !== at)
        return;
      this.hints = true;
      later.notify();
    });
  }
  sync() {
    const state = this.feed.state;
    const groups = projectGroups2(state);
    this.selected = viewMode() === "project" ? selected(groups) : null;
    if (!checking3()) {
      this.tiles.find(groups);
      this.followAdded(groups);
      this.followRename();
      const page = projectPageKey();
      if (page !== null && state.note === "" && !groups.some((g) => g.key === page))
        showTabs();
    }
    const rows = sidebarRows({
      state,
      groups,
      tabs: liveProjectTabs(this.liveTabsInput(groups)),
      foldedProjects: viewState.foldedProjects.get(),
      terminals: checking3() ? [] : openTerminals(groups),
      pinnedTerminals: pinnedTerminals(terminals3()),
      selected: this.selected
    });
    return { rows, connected: state.note === "" };
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/sidebar.ts
import { v_flex as v_flex3 } from "gpui-base";
import { div as div6 } from "gpui-kit";
import { spaces as spaces6 } from "herdr";

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/sidebar-reveal.ts
var sidebarRevealIndex = (rowCount, activeRow, spaceActiveAt) => {
  if (activeRow >= 0)
    return 1 + activeRow;
  if (spaceActiveAt < 0)
    return -1;
  return 1 + Math.max(1, rowCount) + 1 + spaceActiveAt;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/sidebar.ts
var BOTTOM = 16;
var HUB_TOP = 9;
var LIST_TOP = 5;
var PINNED_TOP = 13;
var PINNED_MAX = "45%";
var openPlace = (key, groups, cx) => {
  const choice = switchChoice(key, groups.map((g) => g.key), spaces6().map((s) => s.id));
  if (choice === "project") {
    const group = groups.find((g) => g.key === key);
    if (group)
      openProject(group, cx);
    return;
  }
  if (choice === "space")
    selectSpace(key);
};
var listReveal = ({ pinned, projects }, spaceActiveAt) => {
  const rows = [...pinned, ...projects];
  const active = rows.findIndex((row) => row.active);
  const inPinned = active >= 0 && active < pinned.length;
  const space = viewMode() === "space" ? spaceActiveAt : -1;
  return {
    key: active >= 0 ? `${inPinned}:${rows[active].key}` : space < 0 ? null : `space:${space}`,
    pinned: inPinned,
    index: inPinned ? 1 + active : sidebarRevealIndex(projects.length, active - pinned.length, space)
  };
};
var revealed = (scroll, shownKey, reveal) => {
  if (reveal.key !== shownKey && reveal.index >= 0)
    (reveal.pinned ? scroll.pinned : scroll.lists).scroll_to_item(reveal.index);
  return reveal.key;
};

class SidebarView {
  t;
  constructor(t) {
    this.t = t;
  }
  render(hubRows, list, spaceList, scroll, onResize, watchCtrl, hover) {
    const t = this.t;
    const lists = v_flex3().id("sidebar-lists").flex_1().min_h(0).gap(SIDEBAR_GAP).pt(LIST_TOP).overflow_y_scroll().track_scroll(scroll.lists).on_size_change((size, cx) => onResize(size.height, cx)).on_mouse_up("left", (_e, cx) => spaceList.clearPress(cx)).on_window_mouse_move((e, cx) => watchCtrl(e.modifiers.control, cx)).children(list.projects).child(spaceList.header).children(spaceList.items).child(div6().flex_none().h(BOTTOM));
    return v_flex3().id("sidebar").on_hover(hover).size_full().min_h(0).bg(t.chrome).gap(SIDEBAR_GAP).child(v_flex3().flex_none().pt(HUB_TOP).gap(SIDEBAR_GAP).children(hubRows)).when(list.pinned.length > 0, (el) => el.child(v_flex3().id("sidebar-pinned").flex_none().max_h(PINNED_MAX).mt(PINNED_TOP).pb(4).gap(SIDEBAR_GAP).overflow_y_scroll().track_scroll(scroll.pinned).children(list.pinned))).child(lists);
  }
}

// packages/state/src/space-tree.ts
var spaceTree = (list) => {
  const mains = new Set(list.flatMap(({ g }) => g && !g.linked ? [g.repo] : []));
  const nested = ({ g }) => g !== null && g.linked && mains.has(g.repo);
  const out = [];
  const placed = new Set;
  for (const row of list) {
    if (nested(row))
      continue;
    out.push({ ...row, tree: null });
    if (row.g === null || row.g.linked || placed.has(row.g.repo))
      continue;
    const { repo } = row.g;
    placed.add(repo);
    const kids = list.filter((kid) => nested(kid) && kid.g?.repo === repo);
    for (const [n, kid] of kids.entries())
      out.push({ ...kid, tree: n === kids.length - 1 ? "└─" : "├─" });
  }
  return out;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/spaces.js
import { v_flex as v_flex4, h_flex as h_flex6 } from "gpui-base";
import { div as div7, svg as svg5 } from "gpui-kit";
import {
  spaces as allSpaces,
  machines as machines2,
  panes as panes4,
  run as run6,
  openOverlay as openOverlay7,
  exec as exec3,
  hc as hc2,
  theme as theme2,
  shared as shared13,
  setShared as setShared11,
  watchFolder,
  window as window4,
  layout as layout2
} from "herdr";
var inSpaces = () => viewMode() === "space";
var spaces7 = () => allSpaces().filter((s) => !isProjectSpace(s.id));
function find(node, id) {
  if (node?.id === id)
    return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found)
      return found;
  }
  return null;
}
var narrow = () => (find(layout2(), "sidebar")?.size?.px ?? Infinity) < 160;
function place2(s, ps) {
  const tabs = new Set((s.tabs ?? []).map((c) => c.id));
  return ps.find((p) => tabs.has(p.tab) && p.cwd)?.cwd || s.folder;
}
var RAIL_CELL = 32;
var HAS_LETTER = /[\p{L}\p{N}]/u;
var SIDE_MIN = 48;
var railCell = (el) => h_flex6().flex_none().justify_center().child(el);
var where = (s, ps) => JSON.stringify([s.machine ?? null, place2(s, ps)]);
var base = (path) => path.replace(/\/+$/, "").split("/").pop();
var repoName = (common) => {
  if (common.endsWith("/.git"))
    return base(common.slice(0, -5));
  const own = base(common);
  return own === ".bare" ? base(common.slice(0, -own.length - 1)) : own.replace(/\.git$/, "");
};
var FALLBACK = 60000;
var AT_ONCE = 6;
async function both(a, b) {
  const done = await Promise.allSettled([a, b]);
  const failed = done.find((d) => d.status === "rejected");
  if (failed)
    throw failed.reason;
  return done.map((d) => d.value);
}
var MARK2 = {
  ansi6: "#22a99a",
  ansi3: "#e3814f",
  ansi4: "#5b8def",
  ansi5: "#8b7cf6",
  ansi2: "#3fae6a",
  ansi1: "#d9649a"
};
function glyph(status) {
  return status === "blocked" || status === "done" ? "●" : "·";
}
function tone(t, status) {
  return t[status] ?? t.unknown;
}

class Spaces {
  init(_props, cx) {
    this.git = {};
    this.checked = {};
    this.unsure = new Set;
    this.pending = new Set;
    this.busy = {};
    this.ready = {};
    this.at = {};
    this.watching = new Map;
    this.shown = new Set(spaces7().map((s) => s.id));
    this.born = {};
    this.pressed = null;
    this.over = null;
    this.activeAt = -1;
    this.machines = [];
    this.pickingIcon = undefined;
    try {
      this.reconnecting = JSON.parse(localStorage.getItem("machines.reconnecting") ?? "{}");
      if (!this.reconnecting || typeof this.reconnecting !== "object" || Array.isArray(this.reconnecting))
        this.reconnecting = {};
      for (const state of Object.values(this.reconnecting))
        state.busy = false;
    } catch {
      this.reconnecting = {};
    }
    this.folded = new Set(viewState.foldedMachines.get());
    this.refreshMachines(cx);
    cx.timer.every(250, (cx) => {
      if (!window4()?.visible)
        return;
      if (Date.now() - this.machinesAt >= 15000)
        this.refreshMachines(cx);
      this.checkNew(cx);
    });
  }
  checkNew(cx) {
    const now = Date.now();
    const sp = spaces7();
    for (const s of sp)
      if (!this.shown.has(s.id))
        this.born[s.id] ??= now;
    const due = this.due(now, sp, panes4());
    if (due.size || this.pending.size)
      this.refreshGit(due, cx);
    if (sp.some((s) => !this.shown.has(s.id)) || this.orderingDue(now))
      cx.notify();
  }
  due(now, sp, ps) {
    const at = {};
    for (const s of sp)
      at[s.id] = where(s, ps);
    const keys = new Set(Object.values(at).filter((k) => JSON.parse(k)[1]));
    for (const k of Object.keys(this.git))
      if (!keys.has(k)) {
        delete this.git[k];
        delete this.checked[k];
        this.unsure.delete(k);
      }
    const repos = new Set(Object.values(this.git).filter(Boolean).map((g) => g.repo));
    for (const [repo, pending] of this.watching)
      if (!repos.has(JSON.stringify([null, repo]))) {
        this.watching.delete(repo);
        pending.cancel();
      }
    const due = new Set([...keys].filter((k) => !(k in this.git)));
    for (const [id, k] of Object.entries(at))
      if (this.at[id] && this.at[id] !== k && keys.has(k))
        due.add(k);
    this.at = at;
    const spaceOf = {};
    for (const s of sp)
      for (const t of s.tabs ?? [])
        spaceOf[t.id] = s;
    const busy = {};
    for (const p of ps) {
      if (!p.terminal || !spaceOf[p.tab])
        continue;
      busy[p.pane] = p.status === "working" || !(p.program?.shell || p.program?.agent);
      if (this.busy[p.pane] && !busy[p.pane])
        this.sameRepo(at[spaceOf[p.tab].id], keys).forEach((k) => due.add(k));
    }
    this.busy = busy;
    for (const m of machines2()) {
      const ready = m.layout === "ready";
      if (ready && this.ready[m.name] === false) {
        for (const k of keys)
          if (JSON.parse(k)[0] === m.name)
            due.add(k);
      }
      this.ready[m.name] = ready;
    }
    if (window4().active) {
      for (const k of keys) {
        const asks = this.git[k] || this.unsure.has(k);
        if (asks && !this.folded.has(JSON.parse(k)[0]) && now - (this.checked[k] ?? 0) > FALLBACK)
          due.add(k);
      }
    }
    return due;
  }
  sameRepo(key, keys) {
    const repo = this.git[key]?.repo;
    return [key, ...repo ? [...keys].filter((k) => this.git[k]?.repo === repo) : []];
  }
  refreshMachines(cx) {
    this.machinesAt = Date.now();
    cx.spawn(async (cx) => {
      try {
        const r = await hc2(["machine", "ls", "--json"]);
        if (r.code === 0)
          this.machines = (JSON.parse(r.stdout).machines ?? []).filter((m) => !m.temporary);
      } catch {}
      cx.notify();
    });
  }
  rebuilt(machine) {
    return machine?.state === "unreachable" && /^a different core answers there \("[^"]+"\)$/.test(machine.why ?? "");
  }
  reconnect(machine, cx) {
    const name = machine.name;
    if (this.reconnecting[name]?.busy)
      return;
    const state = this.reconnecting[name] ??= { machine, removed: false };
    state.busy = true;
    state.error = null;
    localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
    cx.notify();
    cx.spawn(async (cx) => {
      try {
        const ask = async (args) => {
          const r = await hc2([...args, "--json"]);
          if (r.code !== 0) {
            let error;
            try {
              error = JSON.parse(r.stdout || r.stderr).error?.message;
            } catch {}
            throw new Error(error || r.stderr || r.stdout || "Couldn't connect.");
          }
        };
        if (!state.removed) {
          await ask(["machine", "rm", name]);
          state.removed = true;
          localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
        }
        const args = ["machine", "add"];
        if (machine.via)
          args.push("--via", machine.target);
        else
          args.push(machine.target);
        args.push("--name", name);
        if (machine.session)
          args.push("--session", machine.session);
        if (machine.temporary)
          args.push("--temp");
        await ask(args);
        this.folded.delete(name);
        viewState.foldedMachines.set([...this.folded]);
        delete this.reconnecting[name];
      } catch {
        state.error = "Couldn't connect";
        state.busy = false;
      }
      localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
      this.refreshMachines(cx);
      cx.notify();
    });
  }
  refreshGit(keys, cx) {
    for (const k of keys)
      this.pending.add(k);
    if (this.refreshing)
      return;
    this.refreshing = true;
    cx.spawn(async (cx) => {
      while (this.pending.size) {
        const keys = [...this.pending];
        this.pending.clear();
        let next = 0;
        await Promise.all(Array.from({ length: Math.min(AT_ONCE, keys.length) }, async () => {
          while (next < keys.length)
            await this.check(keys[next++], cx);
        }));
      }
      this.refreshing = false;
      cx.notify();
    });
  }
  async check(key, cx) {
    const [on, cwd] = JSON.parse(key);
    this.checked[key] = Date.now();
    this.unsure.delete(key);
    try {
      const [r, common] = await both(exec3("git", ["rev-parse", "--path-format=absolute", "--show-toplevel"], { cwd, on }), exec3("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd, on }));
      if (r.code !== 0 || common.code !== 0) {
        if (!/not a git repository/i.test(r.code !== 0 ? r.stderr : common.stderr)) {
          this.unsure.add(key);
          this.git[key] ??= null;
        } else
          this.git[key] = null;
        return;
      }
      const top = r.stdout.replace(/\n$/, ""), repo = common.stdout.replace(/\n$/, "");
      const [branch, counts] = await both(exec3("git", ["symbolic-ref", "-q", "HEAD"], { cwd, on }), exec3("git", ["rev-list", "--left-right", "--count", "HEAD...@{upstream}"], { cwd, on }));
      const name = repoName(repo);
      const [ahead, behind] = counts.code === 0 ? counts.stdout.trim().split(/\s+/).map(Number) : [0, 0];
      const info = {
        name,
        branch: branch.code === 0 ? branch.stdout.trim().replace(/^refs\/heads\//, "") : "(detached)",
        ahead,
        behind,
        repo: JSON.stringify([on, repo]),
        linked: repo !== `${top}/.git`
      };
      this.git[key] = info;
      if (!on)
        this.watch(repo, cx);
    } catch {
      this.git[key] ??= null;
      this.unsure.add(key);
    }
  }
  watch(repo, cx) {
    if (this.watching.has(repo))
      return;
    const pending = watchFolder(repo);
    this.watching.set(repo, pending);
    cx.spawn(async (cx) => {
      let current = pending;
      try {
        for (;; ) {
          await current;
          if (this.watching.get(repo) !== current)
            return;
          const mine = JSON.stringify([null, repo]);
          const keys = Object.keys(this.git).filter((k) => this.git[k]?.repo === mine);
          if (!keys.length)
            break;
          if (window4()?.visible)
            this.refreshGit(keys, cx);
          else
            for (const k of keys)
              this.pending.add(k);
          current = watchFolder(repo);
          this.watching.set(repo, current);
        }
      } catch {}
      if (this.watching.get(repo) === current)
        this.watching.delete(repo);
    });
  }
  menu(w) {
    openMenu({ mod: "menu", kind: "popup", width: 200, height: 260, props: { tab: "space", target: { id: w.id } } });
  }
  orderingDue(now) {
    return this.ordering && now - this.ordering.at >= 1000 && this.ordering.machines.every((name) => machines2().some((m) => m.name === name && m.layout === "ready"));
  }
  ordered() {
    const sp = spaces7(), ps = panes4();
    const ready = (w) => this.shown.has(w.id) || where(w, ps) in this.git || Date.now() - (this.born[w.id] ??= Date.now()) > 1500;
    for (const w of sp)
      if (!this.shown.has(w.id) && ready(w))
        this.shown.add(w.id);
    const out = spaceTree(sp.map((w, i) => ({ w, i, g: this.git[where(w, ps)] ?? null })));
    const order = sp.map((w) => w.id);
    const target = out.map((r) => r.w.id);
    const key = JSON.stringify([order, target, machines2()]);
    if (order.every((id, i) => id === target[i])) {
      this.ordering = null;
    } else if (this.ordering?.key !== key || this.orderingDue(Date.now())) {
      const moved = new Set;
      this.ordering = { key, at: Date.now(), machines: [] };
      for (let i = 0;i < out.length; i++) {
        const from = order.indexOf(out[i].w.id);
        if (from === i)
          continue;
        run6("space.move", { id: out[i].w.id, index: i + 1 });
        moved.add(out[i].w.machine ?? null);
        order.splice(i, 0, order.splice(from, 1)[0]);
      }
      this.ordering.machines = [...moved];
    }
    return out.filter((r) => this.shown.has(r.w.id));
  }
  grouped(t, collapsed) {
    const rows = this.ordered();
    const draw = (r) => collapsed ? this.compact(r, t) : this.row(r, t);
    this.activeAt = -1;
    const remote = [
      ...new Set([
        ...rows.map((r) => r.w.machine).filter(Boolean),
        ...this.machines.map((m) => m.name),
        ...Object.keys(this.reconnecting)
      ])
    ].filter((m) => m in this.reconnecting || this.machines.find((k) => k.name === m)?.state !== "unreachable").sort();
    const loading = (m) => {
      const layout = machines2().find((k) => k.name === m)?.layout;
      return layout === "loading" || !layout && this.machines.some((k) => k.name === m && k.state === "connected") || spaces7().some((s) => (s.machine ?? null) === m && !this.shown.has(s.id));
    };
    const loadingRow = (m) => h_flex6().id(`machine-loading-${m ?? "local"}`).h(SIDEBAR_ROW).flex_none().px(collapsed ? 0 : SIDEBAR_PAD).items_center().when(collapsed, (el) => el.justify_center()).text_size(BODY).text_color(t.muted).child(collapsed ? "…" : "Loading…");
    if (!remote.length) {
      const local = rows.filter((r) => !r.w.machine);
      if (loading(null) && !local.length)
        return [loadingRow(null)];
      this.activeAt = local.findIndex((r) => r.w.active);
      return local.map(draw);
    }
    let before = 0;
    const machineNames = [null, ...remote];
    return machineNames.flatMap((m) => {
      const mine = rows.filter((r) => (r.w.machine ?? null) === m);
      const repair = this.reconnecting[m];
      const machine = this.machines.find((k) => k.name === m) ?? repair?.machine;
      const connected = !m || machine?.state === "connected";
      const rebuilt = this.rebuilt(machine) || !!repair;
      const login = machine?.state === "needs_login" ? `hc machine login ${m}` : null;
      const folded = this.folded.has(m);
      const glyph = svg5(machineIcon(m)).size(INLINE_ICON).flex_none();
      const badge = div7().absolute().right(-3).bottom(-2).size(6).rounded_full().border_1().border_color(t.chrome).bg(t.dim);
      const bar = button(`machine-${m ?? "local"}`, "Machine", m ?? "This computer").on_mouse_down("right", (_e, cx) => {
        this.pickingIcon = this.pickingIcon === m ? undefined : m;
        cx.notify();
      }).h(SIDEBAR_ROW).flex_none().px(collapsed ? 0 : SIDEBAR_PAD).gap(8).items_center().text_size(META).font_medium().text_color(t.muted).when(collapsed, (el) => el.mt(4).w(RAIL_CELL).justify_center().rounded(RADIUS).tooltip(login ? `${m} needs a login: run ${login}. Click for Copy.` : m ? `${m} · ${connected ? "connected" : (machine?.state ?? "asleep").replace(/_/g, " ")}` : "This computer")).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
        if (collapsed && login) {
          run6("app.settings", { section: "machines" });
          return;
        }
        folded ? this.folded.delete(m) : this.folded.add(m);
        viewState.foldedMachines.set([...this.folded]);
        cx.notify();
      }).when(machine?.keeps_running_after_logout === false, (el) => el.child(button(`machine-logout-${m}`, "Fix logout for", m).flex_none().text_color(t.blocked).tooltip("Agents stop when you disconnect. Click for the fix.").on_click((_e, cx) => {
        cx.stop_propagation();
        openOverlay7({ mod: "machine-add", kind: "dialog", width: 560 });
      }).child("⚠"))).when(!collapsed, (el) => el.child(glyph)).when(collapsed, (el) => el.child(div7().relative().flex_none().child(glyph).when(Boolean(m) && !connected, (el) => el.child(badge)))).when(!collapsed, (el) => el.child(div7().flex_1().truncate().child(m ?? "This computer")).when(!connected && !rebuilt && !login, (el) => el.child(div7().flex_none().child((machine?.state ?? "asleep").replace(/_/g, " ")))).when(rebuilt, (el) => el.child(h_flex6().flex_none().gap(4).items_center().child(div7().max_w(128).truncate().child(repair?.error || "rebuilt ·")).child(button(`machine-connect-${m}`, "Connect to", m).text_color(repair?.error ? t.blocked : t.muted).hover((s) => s.text_color(t.foreground)).tooltip(repair?.error || "This machine was rebuilt or replaced. Click to connect to the new one.").cursor_pointer().on_click((_e, cx) => {
        cx.stop_propagation();
        this.reconnect(machine, cx);
      }).child(repair?.busy ? "Connecting…" : "Connect")))).when(connected, (el) => el.child(button(`machine-add-${m ?? "local"}`, "New space on", m ?? "This computer").flex_none().size(HIT_BOX).flex().items_center().justify_center().rounded(SIDEBAR_RADIUS).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_click((_e, cx) => {
        cx.stop_propagation();
        showTabs();
        run6("space.new", { machine: m ?? "" });
      }).child(svg5(icon("plus")).size(CHROME_ICON)))).child(svg5(icon(folded ? "chevron-right" : "chevron-down")).size(INLINE_ICON).flex_none()));
      const chosen = chosenKinds()[m ?? "local"];
      const picker = () => h_flex6().h(SIDEBAR_ROW).flex_none().px(SIDEBAR_PAD).gap(4).items_center().text_size(META).text_color(t.dim).children(Object.keys(KIND_LABELS).map((kind) => button(`machine-icon-${m ?? "local"}-${kind}`, `${KIND_LABELS[kind]} icon for`, m ?? "This computer").flex_none().size(INLINE_HIT_BOX).flex().items_center().justify_center().rounded(RADIUS).when(kind === (chosen ?? detectedKind(m)), (el) => el.bg(t.raised).text_color(t.foreground)).hover((s) => s.bg(t.hover).text_color(t.foreground)).tooltip(KIND_LABELS[kind]).cursor_pointer().on_click((_e, cx) => {
        chooseKind(m, kind);
        cx.notify();
      }).child(svg5(kindIcon(kind)).size(CHROME_ICON)))).when(Boolean(chosen), (el) => el.child(button(`machine-icon-${m ?? "local"}-auto`, "Automatic icon for", m ?? "This computer").flex_none().px(4).rounded(RADIUS_SMALL).hover((s) => s.text_color(t.foreground)).tooltip(`Detected: ${KIND_LABELS[detectedKind(m)]}`).cursor_pointer().on_click((_e, cx) => {
        chooseKind(m, null);
        cx.notify();
      }).child("Auto")));
      const head = !collapsed && this.pickingIcon === m ? v_flex4().flex_none().child(bar).child(picker()) : bar;
      const empty = button(`machine-new-${m ?? "local"}`, "Create first space on", m ?? "This computer").h(SIDEBAR_ROW).flex_none().px(collapsed ? 0 : SIDEBAR_PAD).gap(8).items_center().rounded(SIDEBAR_RADIUS).text_size(BODY).text_color(t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_click(() => (showTabs(), run6("space.new", { machine: m ?? "" }))).when(collapsed, (el) => el.w(RAIL_CELL).rounded(RADIUS).justify_center().tooltip(`New space on ${m ?? "this computer"}`).child(svg5(icon("plus")).size(CHROME_ICON))).when(!collapsed, (el) => el.child(svg5(icon("plus")).size(INLINE_ICON)).child("New space there"));
      if (!collapsed && rebuilt) {
        before += 1;
        return [head];
      }
      const cell = collapsed ? railCell : (el) => el;
      const guidance = !collapsed && login ? [
        v_flex4().px(8).pb(8).gap(4).flex_none().child(div7().text_size(META).text_color(t.blocked).child("needs a login: run")).child(h_flex6().gap(4).items_center().child(div7().flex_1().min_w(0).truncate().tooltip(login).font_family(monoFont()).text_size(BODY).text_color(t.muted).child(login)).child(button(`machine-login-copy-${m}`, "Copy machine login for", m).flex_none().px(4).py(4).rounded(RADIUS_SMALL).text_size(BODY).font_medium().text_color(t.foreground).bg(t.raised).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
          cx.stop_propagation();
          cx.write_to_clipboard(login);
          this.copiedLogin = login;
          cx.notify();
        }).child(this.copiedLogin === login ? "Copied" : "Copy")))
      ] : [];
      const items = [
        cell(head),
        ...guidance,
        ...folded ? [] : mine.length ? mine.map(draw) : [loading(m) ? loadingRow(m) : cell(empty)]
      ];
      const first = folded ? -1 : mine.findIndex((r) => r.w.active);
      if (first >= 0)
        this.activeAt = before + 1 + guidance.length + first;
      before += items.length;
      return items;
    });
  }
  gitTail(g, tree, name, t) {
    const raw = g.branch ?? "detached";
    const same = (a) => a.toLowerCase() === name.toLowerCase();
    const branch = same(raw) || raw === "master" || raw === "main" ? "" : raw;
    const repo = tree || same(g.name) ? "" : g.name;
    const where = [repo, branch].filter(Boolean).join(" · ");
    return h_flex6().flex_auto().min_w(where ? SIDE_MIN : 0).gap(4).justify_end().items_center().text_size(META).text_color(t.dim).when(Boolean(where), (el) => el.child(div7().min_w(0).truncate().child(where))).when(g.ahead > 0, (el) => el.child(div7().flex_none().text_color(t.ansi2).child(`↑${g.ahead}`))).when(g.behind > 0, (el) => el.child(div7().flex_none().text_color(t.ansi1).child(`↓${g.behind}`)));
  }
  row({ w, i, g, tree }, t) {
    const on = w.active && inSpaces();
    const fromIndex = this.pressed === null ? -1 : spaces7().findIndex((s) => s.id === this.pressed);
    const colors = shared13("space.colors") ?? {};
    const color = colors[w.id] ?? "ansi6";
    const fill = color.startsWith("#") ? color : MARK2[color] ?? t[color];
    return button(`space-${w.id}`, "Space", w.name, w.machine).flex_col().items_stretch().relative().px(SIDEBAR_PAD).h(SIDEBAR_ROW).flex_none().justify_center().map((el) => sidebarRow(t, el, on)).cursor_pointer().when(this.pressed === w.id && this.over !== w.id, (el) => el.opacity(0.5)).when(this.pressed !== null && this.over === w.id && this.pressed !== w.id, (el) => el.child(div7().absolute().left(0).right(0).h(2).bg(t.accent).when(fromIndex < i, (line) => line.bottom(0)).when(fromIndex > i, (line) => line.top(0)))).on_mouse_down("left", () => {
      this.pressed = w.id;
      this.over = w.id;
    }).on_mouse_up("left", (_e, cx) => {
      const from = this.pressed;
      const over = this.over;
      this.pressed = null;
      this.over = null;
      if (from !== null && over === w.id && from !== w.id) {
        const index = spaces7().findIndex((s) => s.id === w.id);
        if (index !== -1)
          run6("space.move", { id: from, index: index + 1 });
      }
      cx.notify();
    }).on_mouse_down("right", () => this.menu(w)).on_click(() => selectSpace(w.id)).child(h_flex6().gap(8).items_center().when(Boolean(tree), (el) => el.pl(16).child(svg5(icon("git-branch")).size(INLINE_ICON).flex_none().text_color(t.dim))).when(!tree, (el) => el.child(spaceTile(fill, HAS_LETTER.test(w.name) ? projectMark(w.name).text : chosenText(w.name)))).child(div7().flex_initial().min_w(SIDE_MIN).truncate().text_size(BODY).text_color(on ? sidebarSelectedInk(t) : t.foreground).child(w.name)).child(g ? this.gitTail(g, tree, w.name, t) : div7().flex_1())).map((row) => v_flex4().id(`space-drag-${w.id}`).flex_none().on_mouse_move((_e, cx) => {
      const source = spaces7().find((s) => s.id === this.pressed);
      const over = source && (source.machine ?? null) === (w.machine ?? null) ? w.id : null;
      if (this.pressed !== null && this.over !== over) {
        this.over = over;
        cx.notify();
      }
    }).child(row));
  }
  compact({ w, i }, t) {
    return railCell(button(`space-${w.id}`, "Space", w.name, w.machine).relative().w(RAIL_CELL).h(SIDEBAR_ROW).rounded(RADIUS).justify_center().items_center().border(1).border_color(w.active && inSpaces() ? t.border : CLEAR).when(w.active && inSpaces(), (el) => el.bg(sidebarSelectedFill(t)).when(isLight(t), (lit) => lit.shadow_sm())).when(!w.active || !inSpaces(), (el) => el.hover((s) => s.bg(sidebarHover(t)))).cursor_pointer().on_click(() => selectSpace(w.id)).child(div7().text_color(w.active && inSpaces() ? sidebarSelectedInk(t) : t.muted).child(String(i + 1))).child(div7().absolute().right(4).text_color(tone(t, w.status)).child(glyph(w.status))));
  }
  render() {
    const t = theme2();
    const collapsed = narrow();
    const palette = ["ansi6", "ansi3", "ansi4", "ansi5", "ansi2", "ansi1"];
    const sp = spaces7();
    const ids = new Set(sp.map((p) => p.id));
    const kept = Object.fromEntries(Object.entries(shared13("space.colors") ?? {}).filter(([id]) => ids.has(id)));
    let changed = Object.keys(kept).length !== Object.keys(shared13("space.colors") ?? {}).length;
    for (const p of sp) {
      if (kept[p.id] || p.name === "~")
        continue;
      const uses = (c) => Object.values(kept).filter((v) => v === c).length;
      kept[p.id] = palette.reduce((best, c) => uses(c) < uses(best) ? c : best);
      changed = true;
    }
    if (changed)
      setShared11("space.colors", kept);
    const list = this.grouped(t, collapsed);
    const header = h_flex6().h(SIDEBAR_HEADER).mt(12).mx(SIDEBAR_INSET).pl(SIDEBAR_PAD).pr(5).items_center().justify_between().text_size(META).text_color(t.muted).when(collapsed, (el) => el.pl(0).pr(0).justify_center()).when(!collapsed, (el) => el.child(div7().text_size(META).font_medium().text_color(t.muted).child("Spaces"))).child(button("space-new", "New space").size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(SIDEBAR_RADIUS).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_click(() => (showTabs(), run6("space.new"))).child(svg5(icon("plus")).size(CHROME_ICON)));
    return {
      header,
      items: list.map((el) => collapsed ? el : el.mx(SIDEBAR_INSET)),
      activeAt: this.activeAt,
      clearPress: (cx) => {
        this.pressed = null;
        cx.notify();
      }
    };
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/vibest-update.ts
import { closeOverlay as closeOverlay2, openOverlay as openOverlay8 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/layout-version.ts
var LAYOUT_VERSION = "0.0.13";

// packages/schema/src/semver.ts
var SEMVER = /(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/;
var NUMERIC = /^\d+$/;
var compareIdentifiers = (left, right) => {
  const leftNumeric = NUMERIC.test(left);
  const rightNumeric = NUMERIC.test(right);
  if (leftNumeric && rightNumeric)
    return Number(left) - Number(right);
  if (leftNumeric !== rightNumeric)
    return leftNumeric ? -1 : 1;
  return left < right ? -1 : left > right ? 1 : 0;
};
var comparePrerelease = (left, right) => {
  if (left === right)
    return 0;
  if (left === undefined)
    return 1;
  if (right === undefined)
    return -1;
  const a = left.split(".");
  const b = right.split(".");
  for (let i = 0;i < Math.min(a.length, b.length); i++) {
    const order = compareIdentifiers(a[i], b[i]);
    if (order !== 0)
      return order;
  }
  return a.length - b.length;
};
var compareVersions = (left, right) => {
  const a = SEMVER.exec(left);
  const b = SEMVER.exec(right);
  if (a === null || b === null)
    return 0;
  for (const part of [1, 2, 3]) {
    const order = Number(a[part]) - Number(b[part]);
    if (order !== 0)
      return order;
  }
  return comparePrerelease(a[4], b[4]);
};
var isOutdated = (installed, min) => installed !== undefined && min !== undefined && compareVersions(installed, min) < 0;

// apps/vibest-herdr-app-layout/src/shared/vibest-shell.ts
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

// apps/vibest-herdr-app-layout/src/shared/vibest-update.ts
var isCurrentVibest = (note, vibestdVersion, layoutVersion) => {
  if (note !== "")
    return false;
  if (layoutVersion === undefined || layoutVersion === "")
    return true;
  return vibestdVersion !== "" && !isOutdated(vibestdVersion, layoutVersion);
};
var vibestUpdateOffer = (note, vibestdVersion, layoutVersion, putOff) => {
  if (note === VIBEST_TOO_OLD)
    return { shown: true, canWait: false };
  const connectedOlder = note === "" && isOutdated(vibestdVersion || undefined, layoutVersion);
  if (connectedOlder && !putOff)
    return { shown: true, canWait: true };
  return { shown: false, canWait: false };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/vibest-update-controller.ts
class VibestUpdateController {
  host;
  shown = null;
  openedFor = null;
  constructor(host) {
    this.host = host;
    this.host.store.write({ token: this.host.token, open: false, phase: "idle", putOff: false });
  }
  status() {
    const saved = this.host.store.read();
    if (saved?.token === this.host.token)
      return saved;
    return { token: this.host.token, open: false, phase: "idle", putOff: false };
  }
  closeShown(putOff) {
    this.host.store.write({ token: this.host.token, open: false, phase: "idle", putOff });
    if (this.shown !== null) {
      this.host.close(this.shown);
      this.shown = null;
    }
  }
  get active() {
    return this.status().open;
  }
  openNow(note, vibestdVersion) {
    const offer = vibestUpdateOffer(note, vibestdVersion, this.host.layoutVersion, false);
    if (!offer.shown)
      return;
    const current = this.status();
    if (this.shown !== null)
      this.host.close(this.shown);
    this.host.store.write({ token: this.host.token, open: true, phase: "idle", putOff: current.putOff });
    this.shown = this.host.open();
    this.openedFor = offer.canWait ? "older" : "refused";
  }
  follow(note, vibestdVersion) {
    const status = this.status();
    const current = isCurrentVibest(note, vibestdVersion, this.host.layoutVersion);
    if (status.open && status.phase !== "idle") {
      if (status.phase !== "running" && current) {
        this.closeShown(status.putOff);
        this.openedFor = null;
      }
      return;
    }
    if (!status.open && this.shown !== null)
      this.shown = null;
    const offer = vibestUpdateOffer(note, vibestdVersion, this.host.layoutVersion, status.putOff);
    if (offer.shown) {
      const reason = offer.canWait ? "older" : "refused";
      if (this.openedFor !== reason) {
        if (!status.open) {
          this.host.store.write({ token: this.host.token, open: true, phase: "idle", putOff: status.putOff });
          this.shown = this.host.open();
        }
        this.openedFor = reason;
      }
      return;
    }
    if (this.shown !== null || status.open)
      this.closeShown(status.putOff);
    if (!status.putOff)
      this.openedFor = null;
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/vibest-update.ts
var UPDATE_DIALOG_WIDTH = DIALOG_WIDTH;
var openVibestUpdateDialog = (token) => openOverlay8({
  mod: "vibest-update",
  kind: "dialog",
  modal: true,
  width: UPDATE_DIALOG_WIDTH,
  props: token === undefined ? {} : { token }
});

class VibestUpdateFollower {
  launchToken = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  controller;
  constructor() {
    this.controller = new VibestUpdateController({
      token: this.launchToken,
      layoutVersion: LAYOUT_VERSION,
      store: {
        read: () => viewState.vibestUpdate.get(),
        write: (status) => viewState.vibestUpdate.set(status)
      },
      open: () => openVibestUpdateDialog(this.launchToken),
      close: closeOverlay2
    });
  }
  get active() {
    return this.controller.active;
  }
  openNow(note, vibestdVersion) {
    this.controller.openNow(note, vibestdVersion);
  }
  follow(note, vibestdVersion) {
    this.controller.follow(note, vibestdVersion);
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/index.ts
class Sidebar extends View {
  projects;
  spaces;
  firstStart;
  vibestUpdate;
  scroll;
  revealedKey;
  listHeight;
  cx;
  moving = new Set;
  page = new ProjectPage;
  switcherOpen = false;
  init(_props, cx) {
    this.projects = new Projects;
    this.projects.init(cx);
    this.scroll = { pinned: ScrollHandle.new(), lists: ScrollHandle.new() };
    this.revealedKey = null;
    this.listHeight = 0;
    this.cx = cx;
    this.firstStart = new FirstStartFollower(cx);
    if (!isKeyCopy()) {
      this.spaces = new Spaces;
      this.spaces.init(undefined, cx);
      return;
    }
    this.vibestUpdate = new VibestUpdateFollower;
    cx.spawn(async (task) => {
      for (;; )
        this.command(await nextCommand(), task);
    });
  }
  close() {
    this.projects.release();
  }
  command(name, cx) {
    if (name === "switch" || name === "switch-back") {
      const by = name === "switch" ? 1 : -1;
      if (this.switcherOpen)
        stepSwitcher(by);
      else
        openSwitcher(by);
      this.switcherOpen = true;
      return;
    }
    if (name.startsWith(SWITCHER_CLOSED)) {
      this.switcherOpen = false;
      openPlace(name.slice(SWITCHER_CLOSED.length), projectGroups2(this.projects.feed.state), cx);
      return;
    }
    if (name === "open-update") {
      this.vibestUpdate.openNow(this.projects.feed.state.note, viewState.vibestdVersion.get());
      return;
    }
    this.projects.command(name, cx);
  }
  render() {
    if (isKeyCopy()) {
      const state = this.projects.feed.state;
      const groups = projectGroups2(state);
      processContextAction(groups, state.sessions, this.cx);
      followPendingLaunch(groups, this.cx);
      followNavigation(groups, state, this.page);
      followProjects(groups, this.moving, this.cx);
      followSpace();
      if (!checking4()) {
        this.projects.followAdded(groups);
        this.vibestUpdate.follow(state.note, viewState.vibestdVersion.get());
        if (this.vibestUpdate.active)
          this.firstStart.suspend();
        else
          this.firstStart.follow(groups, state);
      }
      return div8();
    }
    const frame = this.projects.sync();
    const spaceList = this.spaces.render();
    const reveal = listReveal(frame.rows, spaceList.activeAt);
    this.revealedKey = revealed(this.scroll, this.revealedKey, reveal);
    const theme = themeColors();
    const projectsView = new ProjectsView(theme, this.projects);
    const counts = viewState.hubCounts.get();
    const page = hubPage();
    const hubRows = [
      projectsView.hubRow("attention", "Attention", page === "attention", counts.attention, true),
      projectsView.hubRow("automation", "Automation", page === "automation", counts.automation, false)
    ];
    return new SidebarView(theme).render(hubRows, projectsView.list(frame.rows, frame.connected), spaceList, this.scroll, (height, cx) => this.resized(height, reveal, cx), (held, cx) => this.projects.watchCtrl(held, cx), (on) => this.projects.hoverSidebar(on));
  }
  resized(height, reveal, cx) {
    if (height === this.listHeight)
      return;
    this.listHeight = height;
    if (reveal.index < 0 || reveal.pinned)
      return;
    this.scroll.lists.scroll_to_item(reveal.index);
    cx.notify();
  }
}
export {
  Sidebar as default
};
