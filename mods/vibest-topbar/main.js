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
var refusalNote = (tag, protocol, own, generation = null) => {
  if (tag !== "ProtocolRejected" || generation !== null || !Number.isFinite(protocol) || protocol <= 0 || protocol === own)
    return REFUSED;
  return protocol < own ? VIBEST_TOO_OLD : LAYOUT_TOO_OLD;
};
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
var downEnvironments = (state) => {
  const ids = [state.localEnvironmentId, ...state.environments.map((each) => each.environmentId)];
  return new Set(ids.filter((id) => id !== null).filter((id) => isDisconnected(state, id)));
};
var withAway = (state, agent) => ({
  ...agent,
  away: isDisconnected(state, agent.session.environmentId) || undefined
});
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
var STATUS_TONE = {
  idle: "idle",
  working: "working",
  blocked: "blocked",
  done: "done",
  error: "blocked",
  unknown: "unknown"
};
var isAgentStatus = (status) => status in STATUS_TONE;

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

// packages/state/src/harness-list.ts
var fixOf = (status) => {
  if (status.type === "outdated")
    return status.update;
  return status.type === "setup" ? status.setup : undefined;
};
var harnessOf = (info) => {
  const fix = fixOf(info.status);
  const { switchModel } = info;
  return {
    id: info.harnessId,
    availability: info.status.type,
    ...fix !== undefined && { fix },
    ...switchModel != null && { switchModel }
  };
};
var upsert = (harnesses, next) => harnesses.some((h) => h.id === next.id) ? harnesses.map((h) => h.id === next.id ? next : h) : [...harnesses, next];
var withoutHarnessList = (state, environmentId) => ({
  ...state,
  harnesses: state.harnesses.filter((list) => list.environmentId !== environmentId)
});
var harnessesConnected = (state, environmentId, infos) => ({
  ...state,
  harnesses: [
    ...state.harnesses.filter((list) => list.environmentId !== environmentId),
    { environmentId, harnesses: infos.map(harnessOf) }
  ]
});
var harnessChanged = (state, environmentId, info) => ({
  ...state,
  harnesses: state.harnesses.map((list) => list.environmentId === environmentId ? { ...list, harnesses: upsert(list.harnesses, harnessOf(info)) } : list)
});

// packages/schema/src/text.ts
var MARK = "…";
var firstLine = (text, mark = MARK) => {
  const end = text.indexOf(`
`);
  return end === -1 ? text : `${text.slice(0, end).trimEnd()}${mark}`;
};
var markdownHeading = (text) => /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(text)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim() ?? "";

// packages/state/src/session-archive.ts
var isLive = ({ session }) => {
  if (session.state === "stopped" || session.state === "archived")
    return false;
  if (session.state !== "open")
    return true;
  const works = session.execution ? session.execution.outcome === null : session.task !== null;
  return session.terminal !== null || works;
};

// packages/state/src/turn-replies.ts
var TURN_ENDED = new Set([
  "session.execution.completed",
  "session.execution.failed",
  "session.execution.interrupted",
  "session.execution.unresolved"
]);
var isTurnEnded = (event) => TURN_ENDED.has(event.type);
var turnReplyOf = (event) => {
  const reply = isTurnEnded(event) ? event.data.reply ?? "" : "";
  return reply.trim() === "" ? null : { id: event.eventId, created: event.createdAt, reply };
};

// packages/state/src/watch-state.ts
var RECONNECTING = "Reconnecting…";
var RECENT_ISSUES = 100;
var RECENT_REPLIES = 200;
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
var project = (p, environmentId, now) => ({
  project: p,
  environmentId,
  changedAt: now
});
var branchOf = (git) => (git?.type === "known" ? git.branch : "").split(`
`).map((line) => line.split("=").at(-1) ?? "").filter((branch) => branch !== "").join(", ");
var publishedOf = (git) => git?.type === "known" ? git.saved && git.pushed : undefined;
var UNOBSERVED = {
  status: "unknown",
  branch: ""
};
var session = (s, localEnvironmentId, before) => ({
  session: s,
  local: s.environmentId === localEnvironmentId,
  parent: s.parentSessionId,
  address: null,
  status: before?.status ?? UNOBSERVED.status,
  branch: before?.branch ?? UNOBSERVED.branch,
  published: before?.published
});
var observed = (s, status) => ({
  ...s,
  status: status.status,
  branch: branchOf(status.git),
  published: publishedOf(status.git)
});
var matching = (ref) => (s) => sameSession(s.session, ref);
var sameProject = (projectId, where) => (p) => p.project.projectId === projectId && p.environmentId === where;
var withStatus = (sessions, status) => sessions.map((s) => sameSession(s.session, status) ? observed(s, status) : s);
var upsert2 = (list, next, same) => list.some(same) ? list.map((item) => same(item) ? next : item) : [...list, next];
var upsertSession = (list, next) => upsert2(list, next, matching(next.session));
var upsertProject = (list, next) => upsert2(list, next, sameProject(next.project.projectId, next.environmentId));
var withoutEnvironment = (state, where) => ({
  ...withoutHarnessList(state, where),
  projects: state.projects.filter((p) => p.environmentId !== where),
  sessions: state.sessions.filter((s) => s.session.environmentId !== where)
});
var upsertIssue = (issues, next) => [
  ...issues.filter((issue) => issue.environmentId !== next.environmentId || issue.issueId !== next.issueId),
  next
].slice(-RECENT_ISSUES);
var RECENT_PAST_SESSIONS = 100;
var pastSessionEvents = (state, ref, eventId) => {
  const key = sessionKey(ref);
  const recent = Object.entries(state.pastSessionEvents ?? {}).filter(([id]) => id !== key);
  recent.push([key, eventId]);
  return Object.fromEntries(recent.slice(-RECENT_PAST_SESSIONS));
};
var turnEnded = (state, event) => {
  if (!("durable" in event))
    return state;
  const reply = turnReplyOf(event);
  if (reply === null)
    return state;
  const next = { environmentId: event.environmentId, sessionId: event.durable.aggregateId, reply };
  const others = state.replies.filter((each) => !sameSession(each, next));
  return { ...state, replies: [...others, next].slice(-RECENT_REPLIES) };
};
var pendingEnvironments = (state, lists) => {
  if (state.note !== "" || state.localEnvironmentId === null)
    return null;
  const pending = new Set([state.localEnvironmentId, ...state.environments.map((e) => e.environmentId)]);
  for (const list of lists)
    pending.delete(list.environmentId);
  return pending;
};
var withInventory = (state, inventory) => {
  const { environmentId: localEnvironmentId, data: environments } = inventory;
  if (state.localEnvironmentId !== null && state.localEnvironmentId !== localEnvironmentId) {
    return { ...emptyState(state.note), localEnvironmentId, environments };
  }
  const known = new Set([localEnvironmentId, ...environments.map((e) => e.environmentId)]);
  return {
    ...state,
    localEnvironmentId,
    environments,
    harnesses: [],
    sessions: state.sessions.filter((s) => known.has(s.session.environmentId)),
    projects: state.projects.filter((p) => known.has(p.environmentId)),
    replies: state.replies.filter((s) => known.has(s.environmentId)),
    issues: state.issues.filter((i) => known.has(i.environmentId))
  };
};
var withMachines = (state, listed) => ({
  ...state,
  environments: state.environments.map((e) => {
    const now = listed.find((each) => each.environmentId === e.environmentId);
    return now === undefined ? e : { ...e, here: now.here };
  })
});
var ended = (s) => s.state === "stopped" || s.state === "archived";
var startsAgain = (before, now) => before !== undefined && (before.state === "queued" || !isLive({ session: before })) && before.execution?.executionId === now.execution?.executionId;
var leaves = (before, now) => ended(now) || !isLive({ session: now }) && !startsAgain(before, now);
var applyRows = (state, where, rows, now) => {
  const kept = withoutEnvironment(state, where);
  const before = (s) => state.sessions.find(matching(s));
  return {
    ...kept,
    projects: rows.projects.reduce((all, p) => upsertProject(all, project(p, where, now)), kept.projects),
    sessions: rows.sessions.filter((s) => !ended(s)).reduce((all, s) => upsertSession(all, session(s, state.localEnvironmentId, before(s))), kept.sessions),
    ...where === state.localEnvironmentId && { note: "" }
  };
};
var applyDetails = (state, where, details) => ({
  ...harnessesConnected(state, where, details.harnesses),
  sessions: details.statuses.reduce(withStatus, state.sessions),
  ...where === state.localEnvironmentId && { localKind: details.localKind ?? null }
});
var applyLists = (state, where, lists, now) => applyDetails(applyRows(state, where, lists, now), where, lists);
var projectsRead = (state, where, projects, now) => ({
  ...state,
  projects: projects.reduce((all, p) => upsertProject(all, project(p, where, now)), state.projects.filter((p) => p.environmentId !== where))
});
var apply = {
  "project.updated": (state, event, now) => ({
    ...state,
    projects: upsertProject(state.projects, project(event.data.project, event.environmentId, now))
  }),
  "session.updated": (state, event) => {
    const s = event.data.session;
    const before = state.sessions.find(matching(s));
    const gone = leaves(before?.session, s);
    return {
      ...state,
      ...gone && { pastSessionEvents: pastSessionEvents(state, s, event.eventId) },
      sessions: gone ? state.sessions.filter((each) => !matching(s)(each)) : upsertSession(state.sessions, session(s, state.localEnvironmentId, before))
    };
  },
  "session.status": (state, event) => ({ ...state, sessions: withStatus(state.sessions, event.data.status) }),
  "session.removed": (state, event) => {
    const ref = { sessionId: event.data.sessionId, environmentId: event.environmentId };
    return {
      ...state,
      pastSessionEvents: pastSessionEvents(state, ref, event.eventId),
      sessions: state.sessions.filter((s) => !sameSession(s.session, ref))
    };
  },
  "project.removed": (state, event) => {
    const where = event.environmentId;
    return {
      ...state,
      projects: state.projects.filter((p) => !sameProject(event.data.projectId, where)(p)),
      sessions: state.sessions.filter((s) => !(s.session.projectId === event.data.projectId && s.session.environmentId === where))
    };
  },
  "environment.updated": (state, event) => {
    const next = event.data.environment;
    const same = (e) => e.environmentId === next.environmentId;
    const before = state.environments.find(same);
    return {
      ...next.status === "connected" ? state : withoutHarnessList(state, next.environmentId),
      environments: upsert2(state.environments, { ...next, here: next.here ?? (before?.status === next.status ? before.here : undefined) }, same)
    };
  },
  "environment.removed": (state, event) => {
    const id = event.data.environmentId;
    return {
      ...withoutEnvironment(state, id),
      environments: state.environments.filter((e) => e.environmentId !== id),
      issues: state.issues.filter((issue) => issue.environmentId !== id),
      replies: state.replies.filter((reply) => reply.environmentId !== id)
    };
  },
  "harness.updated": (state, event) => harnessChanged(state, event.environmentId, event.data.harness),
  "issue.updated": (state, event) => ({
    ...state,
    issues: upsertIssue(state.issues, { ...event.data.issue, environmentId: event.environmentId })
  }),
  "session.execution.completed": turnEnded,
  "session.execution.failed": turnEnded,
  "session.execution.interrupted": turnEnded,
  "session.execution.unresolved": turnEnded
};
var dispatch = (state, type, event, now) => apply[type]?.(state, event, now) ?? state;
var applyEvent = (state, event, now) => dispatch(state, event.type, event, now);

class ListOrder {
  held = new Map;
  count = 0;
  begin(environmentId) {
    this.count += 1;
    this.held.set(environmentId, { id: this.count, events: [], shown: false });
    return { environmentId, id: this.count };
  }
  arrive(event) {
    const where = event.environmentId;
    if (!where)
      throw new Error("Missing event source environment ID");
    if (event.type === "server.connected")
      return { apply: [], read: this.begin(where) };
    if (event.type === "environment.removed" || event.type === "environment.updated") {
      if (event.type === "environment.removed")
        this.held.delete(event.data.environmentId);
      else if (event.data.environment.status !== "connected")
        this.held.delete(event.data.environment.environmentId);
      return { apply: [event], read: null };
    }
    const held = this.held.get(where);
    if (held === undefined)
      return { apply: [event], read: null };
    held.events.push(event);
    return { apply: held.shown ? [event] : [], read: null };
  }
  current(read) {
    return this.held.get(read.environmentId)?.id === read.id;
  }
  show(read) {
    const held = this.held.get(read.environmentId);
    if (held?.id !== read.id)
      return null;
    held.shown = true;
    return held.events;
  }
  settle(read) {
    const held = this.held.get(read.environmentId);
    if (held?.id !== read.id)
      return null;
    this.held.delete(read.environmentId);
    return held.events;
  }
}
var replayed = (state, held, now) => held.reduce((next, event) => applyEvent(next, event, now), state);
var rowsRead = (state, read, rows, held, now) => replayed(applyRows(state, read.environmentId, rows, now), held, now);
var detailsRead = (state, read, details, held, now) => replayed(applyDetails(state, read.environmentId, details), held, now);
var kindsOf = (state) => Object.fromEntries([
  ...state.localKind === null ? [] : [["local", state.localKind]],
  ...state.environments.flatMap((e) => {
    const machine = hcMachine(e);
    return e.kind === undefined ? [] : [[e.environmentId, e.kind], ...machine === undefined ? [] : [[machine, e.kind]]];
  })
]);
var placed = (state, live) => ({
  ...state,
  sessions: state.sessions.map((s) => runningInHc(s) ? { ...s, address: live.get(s.session.sessionId) ?? null } : s)
});
var published = (state) => {
  const { harnesses, issues, replies, ...view } = state;
  return {
    view: JSON.stringify(view),
    kinds: JSON.stringify(kindsOf(state)),
    harnesses,
    issues,
    replies
  };
};
var viewOf = (raw, note) => raw === "" ? emptyState(note) : JSON.parse(raw);
var harnessListsOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var issuesOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var repliesOf = (raw) => raw === "" ? [] : JSON.parse(raw);

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/index.ts
import { div as div4, View } from "gpui-kit";
import { checking as checking3, machines as machines2, nextCommand, panes as panes3, setBadge, shared as shared10, spaces as spaces5, window as window3 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/key-copy.ts
import { props } from "herdr";
var isKeyCopy = () => {
  const given = props() ?? {};
  return given.keys === true;
};

// apps/vibest-herdr-app-layout/src/shared/layout-tree.ts
var MAIN = "main";
var PROJECT_HOME = "project-home";
var RIGHT_STACK = "right-stack";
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
var toggledPanelMode = (mode) => mode === "split" || mode === "panel" ? "hidden" : "split";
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
var lightsShown = () => {
  const w = window();
  return w?.platform === "macos" && !w.fullscreen;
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

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared5, shared as shared6, window as window2 } from "herdr";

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
import { setShared, shared } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared(FOCUS_KEY) ?? ""));
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared(FOCUS_KEY, "");
};
var markPanelClosedNow = () => {
  setShared(CLOSED_AT_KEY, String(Date.now()));
};
var recentlyClosedPanel = (windowMs = 150) => {
  const raw = Number(shared(CLOSED_AT_KEY) ?? 0);
  return Number.isFinite(raw) && isRecentClose(raw, Date.now(), windowMs);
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

// packages/schema/src/asked.ts
var WAITS_FOR_ANSWER = "Waits for your answer";
var ACTIONS = new Map([
  ["command", "Run a command"],
  ["edit", "Edit a file"],
  ["read", "Read a file"],
  ["search", "Search"],
  ["web", "Access the web"],
  ["agent", "Start an agent"]
]);
var askedLine = (request, directory = "") => {
  if ("fields" in request) {
    if (request.metadata.kind === "plan") {
      const heading = markdownHeading(request.description ?? "");
      return heading ? `${request.title}: ${heading}` : request.title;
    }
    return request.fields[0]?.description ?? request.title;
  }
  const { action } = request;
  const folder = directory === "" ? "" : directory.endsWith("/") ? directory : `${directory}/`;
  const title = folder !== "" && request.title.startsWith(folder) ? request.title.slice(folder.length) : request.title;
  const detail = request.detail.trimEnd();
  const verb = ACTIONS.get(action);
  const repeats = action === "command" && detail.startsWith(title.replace(/…$/, ""));
  return !verb ? title || action : !title || repeats ? verb : `${verb}: ${title}`;
};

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
var fenced = (text, language = "") => {
  const longest = Math.max(0, ...[...text.matchAll(/`+/g)].map((m) => m[0].length));
  const fence = "`".repeat(Math.max(3, longest + 1));
  return `${fence}${language}
${text}
${fence}`;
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
var askedInForm = (form) => {
  const { description, metadata, facts, fields } = form;
  const line = askedLine(form);
  if (metadata.kind === "plan")
    return { line, facts, more: description || null };
  const more = fields.flatMap((field, i) => [
    i ? field.description ?? "" : "",
    (field.options ?? []).map(({ label }) => `- ${label}`).join(`
`)
  ]).filter(Boolean).join(`

`);
  return { line, facts, more: more || null };
};
var asked = (agent, request) => {
  if (!request)
    return {
      line: isAsking(agent) ? WAITS_FOR_ANSWER : failureLine(agent) ?? "Stopped with an error",
      more: null
    };
  if ("fields" in request)
    return askedInForm(request);
  const { action, facts } = request;
  const detail = request.detail.trimEnd();
  return {
    line: askedLine(request, agent.session.directory),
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
var openRequests = async (environmentId, sessions, statuses, read, known = []) => {
  const state = applyLists(emptyState(""), environmentId, { sessions, statuses, projects: [], harnesses: [] }, Date.now());
  const pending = new Set(known.map(sessionKey));
  const agents = waitingAgents(state, [], pending).filter((agent) => isAsking(agent) || pending.has(sessionKey(agent.session)));
  const lists = await Promise.all(agents.map(({ session }) => readRequests(session, read, known)));
  return lists.flatMap((list) => list.refs);
};
var HUB_PAGES = ["attention", "automation"];
var newestFirst = (attention) => [...attention].sort((a, b) => b.updatedAt - a.updatedAt);
var without = (hub, environmentId) => ({
  requests: hub.requests.filter((item) => item.environmentId !== environmentId),
  attention: hub.attention.filter((item) => item.environmentId !== environmentId),
  automations: hub.automations.filter((item) => item.environmentId !== environmentId)
});
var hubInventory = (hub, inventory) => {
  const known = new Set([inventory.environmentId, ...inventory.data.map((e) => e.environmentId)]);
  return {
    requests: hub.requests.filter((item) => known.has(item.environmentId)),
    attention: hub.attention.filter((item) => known.has(item.environmentId)),
    automations: hub.automations.filter((item) => known.has(item.environmentId))
  };
};
var hubListed = (hub, environmentId, lists) => {
  const kept = without(hub, environmentId);
  return {
    requests: [...kept.requests, ...lists.requests ?? []],
    attention: newestFirst([...kept.attention, ...lists.attention.map((item) => ({ ...item, environmentId }))]),
    automations: [...kept.automations, ...lists.automations.map((item) => ({ ...item, environmentId }))]
  };
};
var hubEvent = (hub, event) => {
  switch (event.type) {
    case "permission.asked":
    case "form.created":
    case "permission.replied":
    case "form.replied":
    case "form.cancelled": {
      const { environmentId, createdAt, data } = event;
      const requestId = "permission" in data ? data.permission.id : "form" in data ? data.form.id : "requestId" in data ? data.requestId : data.formId;
      const request = { environmentId, sessionId: data.sessionId, requestId, createdAt };
      const requests = hub.requests.filter((each) => each.requestId !== requestId || !sameSession(each, request));
      if (event.type === "permission.asked" || event.type === "form.created")
        requests.push(request);
      return { ...hub, requests };
    }
    case "attention.updated": {
      const item = { ...event.data.attention, environmentId: event.environmentId };
      const others = hub.attention.filter((each) => each.environmentId !== item.environmentId || each.attentionId !== item.attentionId);
      return { ...hub, attention: item.resolvedAt === null ? newestFirst([...others, item]) : others };
    }
    case "automation.updated": {
      const item = { ...event.data.automation, environmentId: event.environmentId };
      const same = (each) => each.environmentId === item.environmentId && each.automationId === item.automationId;
      return {
        ...hub,
        automations: hub.automations.some(same) ? hub.automations.map((each) => same(each) ? item : each) : [...hub.automations, item]
      };
    }
    case "automation.removed":
      return {
        ...hub,
        automations: hub.automations.filter((each) => each.environmentId !== event.environmentId || each.automationId !== event.data.automationId)
      };
    case "environment.removed":
      return without(hub, event.data.environmentId);
    default:
      return hub;
  }
};
var hubCounts = (hub, state) => {
  const items = waiting(state, hub.attention, hub.requests);
  const projects = {};
  for (const { environmentId, projectId } of items) {
    const key = `${environmentId}:${projectId}`;
    projects[key] = (projects[key] ?? 0) + 1;
  }
  return {
    attention: items.length,
    automation: hub.automations.filter((a) => a.status === "active").length,
    projects
  };
};

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared3, shared as shared3, spaces } from "herdr";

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
var EMPTY_SYNC = { pendingUntil: 0, observedFullKey: null };
var fullKeyOf = (projectKey, tabKey) => `${projectKey}\x00${tabKey}`;
var readSyncState = () => {
  const raw = String(shared3(SYNC_KEY) ?? "");
  if (raw === "")
    return EMPTY_SYNC;
  const parsed = JSON.parse(raw);
  return {
    pendingUntil: Number(parsed.pendingUntil ?? 0),
    observedFullKey: parsed.observedFullKey ? String(parsed.observedFullKey) : null
  };
};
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
var sameSync = (a, b) => a.pendingUntil === b.pendingUntil && a.observedFullKey === b.observedFullKey;
var liveProjectTabs = (input) => projectLiveTabs(readProjectTabs(), input);
var syncProjectTabs = (input) => {
  const before = readProjectTabs();
  let next = liveProjectTabs(input);
  const syncBefore = readSyncState();
  let syncNext = syncBefore;
  const liveFocus = focusedVibestSession(input.groups, input.sessions, input.panes);
  const ownedFocus = liveFocus !== null && liveFocus.session.parent !== null;
  if (!input.pageActive && liveFocus !== null && !ownedFocus) {
    const projectKey = liveFocus.group.key;
    const entry = sessionTabEntryFrom(liveFocus.session);
    const tabKey = entryTabKey(entry);
    const liveFullKey = fullKeyOf(projectKey, tabKey);
    const currentList = projectTabList(next, projectKey);
    if (liveFullKey !== syncBefore.observedFullKey) {
      if (Date.now() >= syncBefore.pendingUntil) {
        next = activateProjectTab(next, projectKey, entry);
        syncNext = { pendingUntil: 0, observedFullKey: liveFullKey };
      }
    } else if (currentList.activeKey !== tabKey && currentList.entries.some((item) => entryTabKey(item) === tabKey)) {
      next = activateProjectTab(next, projectKey, entry);
    }
  }
  if (!projectTabsEqual(before, next))
    writeProjectTabs(next);
  if (!sameSync(syncBefore, syncNext))
    writeSyncState(syncNext);
  return { tabs: next, focused: liveFocus };
};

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

// apps/vibest-herdr-app-layout/src/shared/sse.ts
import { Buffer as Buffer2 } from "buffer";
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
var RETRY_MS = 3000;
var STATE = "vibest.environment.state";
var HARNESSES = "vibest.environment.harnesses";
var ISSUES = "vibest.environment.issues";
var REPLIES = "vibest.environment.replies";
var CONNECTING = "Connecting…";
var auth = (d) => ({
  [AUTHORIZATION_HEADER]: bearer(d.token),
  [PROTOCOL_HEADER]: String(PROTOCOL)
});
var sharedWatched = (host) => ({
  ...viewOf(host.read(STATE), CONNECTING),
  harnesses: harnessListsOf(host.read(HARNESSES)),
  issues: issuesOf(host.read(ISSUES)),
  replies: repliesOf(host.read(REPLIES)),
  note: CONNECTING
});
var sharedHub = (host) => ({
  requests: [],
  attention: VIEW.attention.parse(host.read(VIEW.attention.key)),
  automations: VIEW.hub.parse(host.read(VIEW.hub.key))?.automations ?? []
});

class VibestFeed {
  host;
  state;
  hub;
  written = null;
  revision = 0;
  stopped = false;
  order = null;
  machines = "";
  asked = 0;
  connected = false;
  lost = false;
  projectReads = new Set;
  constructor(host) {
    this.host = host;
    this.state = sharedWatched(host);
    this.hub = sharedHub(host);
  }
  start(cx) {
    this.set(this.state);
    this.follow(cx);
  }
  stop() {
    this.stopped = true;
  }
  follow(cx) {
    if (this.stopped)
      return;
    this.lost = this.connected;
    this.connected = false;
    cx.spawn(async (task) => {
      await this.watch(task).catch(() => this.set({ ...this.state, note: this.awayNote() }));
      task.timer.after(this.connected ? 0 : RETRY_MS, (again) => this.follow(again));
    });
  }
  awayNote() {
    return this.state.note === "" || this.lost ? RECONNECTING : NOT_CONNECTED;
  }
  set(state, hub = this.hub) {
    if (this.stopped)
      return;
    const before = this.written;
    const asking = new Set(hub.requests.map(sessionKey));
    const sessions = state.sessions.map((agent) => withAway(state, asking.has(sessionKey(agent.session)) ? { ...agent, session: { ...agent.session, needs: "answer" } } : agent));
    const next = { ...published({ ...state, sessions }), hub, counts: JSON.stringify(hubCounts(hub, state)) };
    if (next.view !== before?.view)
      this.host.write(STATE, next.view);
    if (next.kinds !== before?.kinds)
      this.host.write(VIEW.machineKinds.key, next.kinds);
    if (next.harnesses !== before?.harnesses)
      this.host.write(HARNESSES, JSON.stringify(next.harnesses));
    if (next.issues !== before?.issues)
      this.host.write(ISSUES, JSON.stringify(next.issues));
    if (next.replies !== before?.replies)
      this.host.write(REPLIES, JSON.stringify(next.replies));
    if (hub.attention !== before?.hub.attention)
      this.host.write(VIEW.attention.key, JSON.stringify(hub.attention));
    if (hub.requests !== before?.hub.requests)
      this.revision += 1;
    if (hub.automations !== before?.hub.automations || hub.requests !== before?.hub.requests)
      this.host.write(VIEW.hub.key, JSON.stringify({ automations: hub.automations, revision: this.revision }));
    if (next.counts !== before?.counts)
      this.host.write(VIEW.hubCounts.key, next.counts);
    this.state = state;
    this.hub = hub;
    this.written = next;
  }
  machinesChanged(machines) {
    if (machines === this.machines)
      return;
    this.machines = machines;
    this.askMachines().catch(() => {});
  }
  async askMachines() {
    const asked = ++this.asked;
    const { data } = await this.host.inventory();
    if (asked === this.asked)
      this.set(withMachines(this.state, data));
  }
  readProjects(environmentId) {
    if (this.stopped || this.host.projects === undefined || this.projectReads.has(environmentId) || this.order?.held.has(environmentId)) {
      return;
    }
    this.projectReads.add(environmentId);
    this.host.projects(environmentId).then((projects) => {
      if (!this.stopped && !this.order?.held.has(environmentId))
        this.set(projectsRead(this.state, environmentId, projects, Date.now()));
    }, () => {
      return;
    }).finally(() => {
      this.projectReads.delete(environmentId);
    });
  }
  read(cx, order, read) {
    if (this.stopped || order !== this.order || !order.current(read))
      return;
    cx.spawn(async (task) => {
      const id = read.environmentId;
      const local = id === this.state.localEnvironmentId;
      const peer = this.state.environments.find((e) => e.environmentId === id);
      const rows = this.host.rows(id);
      const lists = await Promise.all([
        this.host.lists(id, local, this.hub.requests, rows),
        rows.then((listed) => this.show(order, read, listed)),
        !local && (!peer?.here || peer.status !== "connected") ? this.askMachines() : undefined
      ]).then(([rows]) => rows, () => null);
      if (this.stopped || order !== this.order || !order.current(read))
        return;
      if (lists === null) {
        task.timer.after(RETRY_MS, (again) => this.read(again, order, read));
        return;
      }
      const held = order.settle(read);
      if (held === null)
        return;
      if (lists.vibestdVersion !== undefined)
        this.host.write(VIEW.vibestdVersion.key, lists.vibestdVersion);
      this.set(detailsRead(this.state, read, lists, held, Date.now()), held.reduce(hubEvent, hubListed(this.hub, id, lists)));
    });
  }
  show(order, read, rows) {
    if (this.stopped || order !== this.order)
      return;
    const held = order.show(read);
    if (held !== null)
      this.set(rowsRead(this.state, read, rows, held, Date.now()), held.reduce(hubEvent, this.hub));
  }
  async watch(cx) {
    const d = await this.host.server();
    if (!d)
      return this.set({ ...this.state, note: this.awayNote() });
    const { path, init } = requestFor(auth(d), "event.subscribe");
    const socket = await httpClient(() => this.host.connect(d.port)).open(path, {
      ...init,
      headers: { ...init.headers, accept: "text/event-stream" }
    });
    const sse = new SseResponse;
    const order = new ListOrder;
    this.order = order;
    let initialized = false;
    try {
      for (;; ) {
        const bytes = await socket.read();
        if (this.stopped)
          return;
        if (bytes === null) {
          if (sse.status === 200)
            return this.set({ ...this.state, note: RECONNECTING });
          const { tag, version, protocol, generation } = sse.refusal();
          this.host.write(VIEW.vibestdVersion.key, version);
          return this.set({ ...this.state, note: refusalNote(tag, protocol, PROTOCOL, generation) });
        }
        const frames = sse.push(bytes);
        if (!initialized && sse.status === 200) {
          const asked = ++this.asked;
          const inventory = await this.host.inventory();
          if (this.stopped)
            return;
          this.set(withInventory(this.state, inventory), hubInventory(this.hub, inventory));
          initialized = true;
          this.connected = true;
          if (asked !== this.asked)
            this.askMachines().catch(() => {});
        }
        const now = Date.now();
        let state = this.state;
        let hub = this.hub;
        for (const frame of frames) {
          if (frame.error)
            return this.set({ ...state, note: RECONNECTING });
          for (const item of frame.result ?? []) {
            const { apply, read } = order.arrive(item);
            state = apply.reduce((next, event) => applyEvent(next, event, now), state);
            hub = apply.reduce(hubEvent, hub);
            if (read !== null)
              this.read(cx, order, read);
          }
        }
        if (state !== this.state || hub !== this.hub)
          this.set(state, hub);
      }
    } finally {
      if (this.order === order)
        this.order = null;
      socket.close();
    }
  }
}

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
var everyPage = async (page, cursor) => {
  const current = await page(cursor);
  const rest = current?.cursor.next === undefined ? [] : await everyPage(page, current.cursor.next);
  return [...current?.data ?? [], ...rest];
};
var LIMIT = "500";
var listProjects = (environmentId) => everyPage((cursor) => call("project.list", { query: { limit: LIMIT, cursor }, environmentId }));
var rows = async (environmentId) => {
  const [projects, sessions] = await Promise.all([
    listProjects(environmentId),
    everyPage((cursor) => call("session.list", { query: { allProjects: "true", limit: LIMIT, cursor }, environmentId }))
  ]);
  return { projects, sessions };
};
var takeProjectsRefresh = () => {
  const raw = String(shared4(SIGNAL.refreshProjects) ?? "");
  if (raw === "")
    return null;
  setShared4(SIGNAL.refreshProjects, null);
  const environmentId = raw.split(`
`)[0] ?? "";
  return environmentId === "" ? null : environmentId;
};
var lists = async (environmentId, local, known, listed) => {
  const [{ sessions }, statuses, harnesses, ping, attention, automations] = await Promise.all([
    listed,
    call("session.status", { environmentId }),
    call("harness.list", { environmentId }),
    local ? call("server.ping") : undefined,
    everyPage((cursor) => call("attention.list", { query: { limit: LIMIT, cursor }, environmentId })),
    everyPage((cursor) => call("automation.list", { query: { limit: LIMIT, cursor }, environmentId }))
  ]);
  return {
    statuses: Object.values(statuses ?? {}),
    requests: await openRequests(environmentId, sessions, Object.values(statuses ?? {}), sessionRequests, known),
    harnesses: harnesses?.data ?? [],
    ...ping !== undefined && { localKind: ping?.kind ?? null, vibestdVersion: ping?.version },
    attention,
    automations
  };
};
var sessionTerminals = () => new Map(terminals().flatMap((t) => t.labels?.["vibest.session"] ? [[t.labels["vibest.session"], t.address]] : []));
var host = {
  server,
  connect: (port) => net.connect("127.0.0.1", port),
  read: (key) => String(shared4(key) ?? ""),
  write: setShared4,
  inventory: async () => {
    const inventory = await call("environment.list");
    if (!inventory?.environmentId)
      throw new Error("Missing serving environment ID");
    return inventory;
  },
  projects: listProjects,
  rows,
  lists
};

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
var startFeed = (cx) => {
  const feed = new VibestFeed(host);
  feed.start(cx);
  return feed;
};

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
var togglePanel = () => setPanelMode(toggledPanelMode(panelMode(liveLayout())));
var closePanelItem = (item) => setPanel(closeItem(readPanel(), item));
var closeActivePanelTab = () => {
  const panel = findNode(liveLayout(), RIGHT_PANEL);
  if (!panel || panel.hidden)
    return false;
  closePanelItem(readPanel().active);
  return true;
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
var viewBelowHub = (pageKey, spaces) => {
  if (pageKey !== null)
    return "project";
  const active = spaces.find((s) => s.active);
  return active !== undefined && isProjectSpace(active.id) ? "project" : "space";
};
var viewShown = (hub, firstPage, pageKey, spaces) => firstPage !== null ? "first" : hub ? "hub" : viewBelowHub(pageKey, spaces);
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;
var tabSessionRef = (tab, groups) => {
  if (!isProjectTab(tab))
    return null;
  const name = local(tab);
  const machine = name === tab ? null : tab.slice(0, tab.length - name.length - 1);
  const owners = new Set(groups.flatMap((g) => g.members.filter((m) => m.machine === machine).map((m) => m.environmentId)));
  return owners.size === 1 ? { environmentId: [...owners][0], sessionId: name.slice(TAB_PREFIX.length) } : null;
};

// packages/state/src/project-page.ts
var closeStartPage = (groups, start, actions) => {
  const group = groups.find((g) => g.key === start?.key);
  if (!group)
    return;
  if (group.tops.length > 0)
    return actions.restore(group);
  actions.setStart(null);
  actions.overview(group);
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

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};
var placeLabel = (environmentId, label) => label === environmentId ? undefined : label?.replace(` (${environmentId})`, "");
var environmentName = (place) => place.label === null ? "This computer" : placeLabel(place.environmentId, place.label) ?? "Remote environment";
var otherComputer = (place) => place.label === null ? null : environmentName(place);
var sessionName = (session, label) => {
  const title = session.title === session.sessionId ? "Untitled session" : session.title;
  return controlName(title, undefined, placeLabel(session.environmentId, label));
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var oneLine = (text) => div().min_w(0).truncate().child(text);
var readableLine = (id, text, name = text) => button(id, name).role("label").tab_stop(false).min_w(0).child(oneLine(text));

// apps/vibest-herdr-app-layout/src/shared/first-start-now.ts
import { machines, shared as shared7, spaces as spaces3 } from "herdr";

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
  asked: Boolean(shared7(SIGNAL.startAsked))
});
var firstPageNow = () => firstStartNow(feed.listed, inTheMiddle()).page;

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared as setShared6, shared as shared8 } from "herdr";
var OPEN_MENU_KEY = SIGNAL.openMenu;
var openMenu = (spec) => {
  const menu = `${Date.now()}:${Math.random()}`;
  setShared6(OPEN_MENU_KEY, menu);
  openOverlay({ ...spec, props: { ...spec.props, menu } });
};

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var BODY = 14;

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/chosen-color.ts
var PRESSED_LIGHT = "#00000010";
var PRESSED_DARK = "#ffffff0d";
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var chosenColor = (background, selected, light) => {
  if (selected.toLowerCase() !== background.toLowerCase())
    return selected;
  return light ? "#0000000f" : "#ffffff14";
};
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
var CARD_RADIUS = 10;
var CLEAR = "#00000000";
var INLINE_GAP = 8;
var BUTTON_ICON_SM = 28;
var DIALOG_FOOTER_RADIUS = RADIUS - 1;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};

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
var openSpaceNewMenu = (at = "pointer") => {
  openMenu({
    mod: "vibest-new-menu",
    kind: "popup",
    width: 260,
    height: 560,
    at,
    props: {
      mode: "space"
    }
  });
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

// apps/vibest-herdr-app-layout/src/shared/sidebar-toggle.ts
import { run as run3 } from "herdr";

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
var makeIconButton = (t, id, name, label, action, size, radius, glyph, on) => button(id, label).size(size).flex_none().flex().items_center().justify_center().rounded(radius).when(on, (el) => el.bg(pressedColor(t))).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(glyph));
var iconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_SM, CARD_RADIUS, CHROME_ICON, on);

// apps/vibest-herdr-app-layout/src/shared/sidebar-toggle.ts
var BAR_PAD = BAR_TOP - EDGE - CARD_BORDER;
var SHOW_SIDEBAR_ICON = "panel-left";
var barInset = (sidebarHidden) => lightsShown() && sidebarHidden ? LIGHTS_INSET - CARD_BORDER : 0;
var showSidebarButton = (t, id) => iconButton(t, id, SHOW_SIDEBAR_ICON, "Show sidebar", () => run3("layout.toggle", { id: "sidebar" }));

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/topbar-state.ts
var NEW_SESSION = "New session";
var SHELL = { icon: "shell", label: "Terminal" };
var topbarTitle = (input) => {
  if (input.activeProjectKey === null || input.page === "home")
    return null;
  if (input.page === "start")
    return { text: NEW_SESSION, controlName: NEW_SESSION, harness: null, closable: true, machine: null };
  if (input.focused === null && input.terminal !== null) {
    const { title, member } = input.terminal;
    return { text: title, controlName: title, harness: SHELL, closable: false, machine: otherComputer(member) };
  }
  const list = projectTabList(input.projectTabs, input.activeProjectKey);
  const entry = list.entries.find((item) => entryTabKey(item) === list.activeKey);
  const shown = input.focused?.session ?? entry;
  if (!shown)
    return null;
  const live = input.focused ?? input.state.sessions.find((s) => sameSession(s.session, shown));
  const harness = live ? harnessVisual(live.session.harness, []) : null;
  const named = list.entries.find((item) => sameSession(item, shown));
  const text = named ? sessionTabLabel(named, live?.session.title) : live?.session.title || shown.title || shown.sessionId;
  const { label } = environmentPlace(input.state, shown.environmentId);
  const { environmentId, sessionId } = shown;
  const name = sessionName({ environmentId, sessionId, title: text }, label);
  const machine = otherComputer({ environmentId, label });
  return { text, controlName: harnessTitle(name, harness), harness, closable: false, machine };
};
var topbarState = (input) => {
  const root = input.layout ?? undefined;
  const panel = findNode(root, RIGHT_PANEL);
  const shownPanel = panelMode(root) === "chat" ? "chat" : panel && !panel.hidden ? findNode(panel, RIGHT_STACK)?.active ?? null : null;
  return {
    title: topbarTitle(input),
    shownPanel,
    sidebarHidden: Boolean(findNode(root, "sidebar")?.hidden)
  };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/view.ts
import { h_flex as h_flex3 } from "gpui-base";
import { div as div3 } from "gpui-kit";
import { run as run4 } from "herdr";
var DRAG_MIN_W = 24;
var panelButton = (t, on) => iconButton(t, "panel-right", on ? "panel-right-shown" : "panel-right", on ? "Hide panel" : "Show panel", () => run4(on ? "layout.hide" : "layout.show", { id: RIGHT_PANEL }), {
  on
});
var titleElement = (t, title, onClose) => h_flex3().id("project-title").flex_initial().min_w(0).px(8).gap(INLINE_GAP).items_center().tooltip(title.controlName).when(title.harness !== null, (el) => el.child(thingTile(title.harness.icon, TILE_SM, title.harness.picture))).child(readableLine("project-title-text", title.text, title.controlName).font_medium().text_color(t.foreground)).when(title.machine !== null, (el) => el.child(div3().flex_none().text_color(t.muted).child(title.machine))).when(title.closable, (el) => el.child(iconButton(t, "project-title-close", "x", `Close ${title.controlName}`, onClose)));
var topbarView = (t, state, win, closeStart) => h_flex3().size_full().min_w(0).pl(win.inset > 0 ? win.inset : EDGE).pr(EDGE).py(win.pad).gap(4).items_center().text_size(BODY).when(state.sidebarHidden, (el) => el.child(showSidebarButton(t, "toggle-sidebar"))).when(state.title !== null, (el) => el.child(titleElement(t, state.title, closeStart))).child(div3().flex_1().min_w(DRAG_MIN_W).h_full()).child(h_flex3().flex_none().gap(4).items_center().when(state.shownPanel === null, (el) => el.child(panelButton(t, false))).when(win.buttons, (el) => el.child(iconButton(t, "minimize", "minus", "Minimize window", () => run4("window.minimize"))).child(iconButton(t, "maximize", "square", "Maximize window", () => run4("window.maximize"))).child(iconButton(t, "close-window", "x", "Close window", () => run4("window.close")))));

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/index.ts
class Topbar extends View {
  feed;
  owner = null;
  markedSeen = null;
  badge = null;
  init(_props, cx) {
    this.badge = null;
    this.feed = new SharedVibestState;
    if (checking3() || !isKeyCopy())
      return;
    this.owner = startFeed(cx);
    cx.spawn(async (task) => {
      for (;; )
        this.command(await nextCommand(), task);
    });
  }
  command(name, cx) {
    const state = this.feed.state;
    const groups = projectGroups2(state);
    if (name === "new" || name === "new-menu")
      return this.openNewMenu();
    if (name === "toggle-panel") {
      if (viewMode() === "project")
        togglePanel();
      return;
    }
    if (name === "recent")
      return switchRecentTab(groups, state.sessions, cx);
    if (name === "close-tab")
      return closeActiveTab(groups, state.sessions, cx);
    if (name.startsWith("tab:")) {
      const index = Number(name.slice("tab:".length));
      if (Number.isInteger(index))
        selectTabIndex(index, groups, state.sessions, cx);
    }
  }
  openNewMenu() {
    const tree = liveLayout();
    const sidebarHidden = Boolean(findNode(tree ?? undefined, "sidebar")?.hidden);
    const at = { x: sidebarHidden ? 16 : 264, y: 44 };
    const pageKey = projectPageKey();
    if (viewBelowHub(pageKey, spaces5()) === "space")
      return openSpaceNewMenu(at);
    const live = this.feed.state;
    const groups = projectGroups2(live);
    const allPanes = panes3();
    const synced = syncProjectTabs({
      groups,
      sessions: live.sessions,
      pendingEnvironments: pendingEnvironments(live, this.feed.harnesses),
      downEnvironments: downEnvironments(live),
      panes: allPanes,
      pageActive: pageKey !== null
    });
    const activeKey = activeProjectKey(groups, live.sessions, synced);
    const activeGroup = groups.find((g) => g.key === activeKey);
    if (activeGroup) {
      const defaultEnvironmentId = startRequest()?.environmentId ?? lastActiveProjectTab(synced.tabs, activeGroup.key)?.environmentId;
      openProjectNewMenu(activeGroup, defaultEnvironmentId, at);
    }
  }
  showBadge() {
    if (checking3())
      return;
    const { attention } = viewState.hubCounts.get();
    if (attention === this.badge)
      return;
    this.badge = attention;
    setBadge(attention > 0 ? String(attention) : null);
  }
  close() {
    this.owner?.stop();
  }
  render() {
    if (isKeyCopy()) {
      this.showBadge();
      this.owner?.machinesChanged(JSON.stringify(machines2()));
      const refreshEnv = takeProjectsRefresh();
      if (refreshEnv !== null)
        this.owner?.readProjects(refreshEnv);
      return div4();
    }
    const tree = liveLayout();
    const pageKey = checking3() ? null : projectPageKey();
    const settled = pageKey === null && shared10(SIGNAL.shownTab) === (activeFocus()?.tab ?? null);
    const allPanes = panes3();
    const live = this.feed.state;
    const groups = projectGroups2(live);
    const synced = checking3() ? { tabs: readProjectTabs(), focused: null } : syncProjectTabs({
      groups,
      sessions: live.sessions,
      pendingEnvironments: pendingEnvironments(live, this.feed.harnesses),
      downEnvironments: downEnvironments(live),
      panes: allPanes,
      pageActive: !settled
    });
    const terminal = checking3() ? undefined : openTerminals(groups).find((t) => t.active);
    const front = checking3() ? null : sessionInFront(groups, live.sessions, allPanes)?.session ?? null;
    const lookedAt = settled && window3()?.active ? front?.session : undefined;
    const unseen = lookedAt?.needs === "look" ? sessionKey(lookedAt) : null;
    if (unseen !== this.markedSeen) {
      this.markedSeen = unseen;
      if (lookedAt && unseen !== null)
        markSeen(lookedAt).catch(() => {});
    }
    const state = topbarState({
      layout: tree,
      page: startRequest() ? "start" : pageKey !== null && heldConversation() === null ? "home" : "conversation",
      state: live,
      projectTabs: synced.tabs,
      activeProjectKey: checking3() ? null : activeProjectKey(groups, live.sessions, synced),
      focused: synced.focused?.session ?? null,
      terminal: terminal ?? null
    });
    return topbarView(themeColors(), state, {
      inset: barInset(state.sidebarHidden),
      buttons: Boolean(window3()?.buttons),
      pad: BAR_PAD
    }, (cx) => closeStartTab(groups, cx));
  }
}
export {
  Topbar as default
};
