import pymysql
conn = pymysql.connect(host='localhost', user='root', password='', db='vending_db')
with conn.cursor(pymysql.cursors.DictCursor) as cursor:
    cursor.execute("SELECT * FROM users")
    for row in cursor.fetchall():
        print(row)
conn.close()
