---
id: TLS-1034
title: Business Days Calculator
slug: business-days-calculator
description: "Count the working days between two dates, Monday to Friday, with weekends left out, free in your browser and ready in seconds."
category: date-time-and-productivity-tools
topics: [business days, working days, weekdays, dates, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: business-days-calculator
faq:
  - q: "What counts as a business day?"
    a: "A business day is a day from Monday to Friday. Saturday and Sunday are weekend days and are not counted."
  - q: "Are the start date and the end date both counted?"
    a: "Yes. Both dates are counted if they fall on a weekday. A single weekday on its own gives 1 business day."
  - q: "What if the end date is before the start date?"
    a: "The tool shows an error. Swap the two dates so the end date comes after the start date."
  - q: "Does the tool count public holidays?"
    a: "No. The tool counts Monday to Friday only and does not know about public holidays, so take holidays off the result by hand if you need to."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Counting working days by hand is slow when a date range covers several weeks, and it is easy to miss a weekend. This calculator counts the business days between two dates for you. It counts Monday to Friday only, leaves Saturday and Sunday out, and tells you how many weekend days and total days are in the range as well.

## Try next

- {{link:TLS-1031}}
- {{link:TLS-1030}}

## How to use

Type the start date in the first box and the end date in the second box. Press Calculate business days and read the answer under the buttons. The answer reads how many business days there are, how many weekend days, and how many days in total. The bars below the answer compare the business days, the weekend days, and the total days. Press Try an example to count the business days from 2026-01-01 to 2026-01-10, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool walks through the range one day at a time, from the start date to the end date, and both dates are included. For each day it checks the day of the week in UTC time. Monday, Tuesday, Wednesday, Thursday and Friday add one to the business day count. Saturday and Sunday add one to the weekend day count. The total days are the number of days from the start date to the end date, plus one, because both end dates are counted. If the end date is before the start date, the tool shows an error instead of a result.

## Worked example

Enter a start date of 2026-01-01 and an end date of 2026-01-10, then press Calculate business days. The tool shows there are 7 business days and 3 weekend days, out of 10 days in total. You can check the answer by hand. 2026-01-01 is a Thursday and 2026-01-02 is a Friday, so that is 2 business days. 2026-01-03 and 2026-01-04 are Saturday and Sunday, so those are the weekend days. 2026-01-05 to 2026-01-09 are Monday to Friday, which is 5 more business days, and 2026-01-10 is a Saturday, the third weekend day. 2 plus 5 is 7 business days, which matches the tool. A single weekday on its own, from 2026-01-05 to 2026-01-05, gives 1 business day, and a single weekend day, from 2026-01-03 to 2026-01-03, gives 0 business days.

## What the result means

The business days tell you how many working days fall inside the date range, which is what you need for project plans, leave counts, and delivery times. The weekend days tell you how much of the range is non working time. If the result is 0 business days, the whole range falls on a weekend. The result counts Monday to Friday only, so remember that public holidays are still counted as business days here, and take them off by hand when they apply.
