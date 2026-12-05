#!/usr/bin/env bash
# maps 1-12 to day_one, day_two, ... day_twelve
case "$1" in
  1) echo day_one ;;
  2) echo day_two ;;
  3) echo day_three ;;
  4) echo day_four ;;
  5) echo day_five ;;
  6) echo day_six ;;
  7) echo day_seven ;;
  8) echo day_eight ;;
  9) echo day_nine ;;
  10) echo day_ten ;;
  11) echo day_eleven ;;
  12) echo day_twelve ;;
  *) exit 1 ;;
esac