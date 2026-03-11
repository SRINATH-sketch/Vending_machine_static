import pymysql
conn = pymysql.connect(host='localhost', user='root', password='', db='vending_db')
with conn.cursor() as cursor:
    cursor.execute("SELECT card_id, count(*) FROM users GROUP BY card_id HAVING count(*) > 1")
    for row in cursor.fetchall():
        print(f"DUPLICATE CARD ID: {row[0]}, COUNT: {row[1]}")
conn.close()
