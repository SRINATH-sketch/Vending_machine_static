import pymysql
conn = pymysql.connect(host='localhost', user='root', password='', db='vending_db')
with conn.cursor(pymysql.cursors.DictCursor) as cursor:
    cursor.execute("SELECT * FROM users")
    print(f"{'ID':<5} | {'Card ID':<15} | {'Name':<20}")
    print("-" * 45)
    for row in cursor.fetchall():
        print(f"{row['id']:<5} | '{row['card_id']}'{'' if row['card_id'] else '' :<15} | {str(row['card_holder_name']):<20}")
conn.close()
