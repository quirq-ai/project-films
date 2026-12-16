total=0
while read n
do
  total=$((total + n))
  echo "total $total"
done
