# import pandas as pd
# from sklearn.model_selection import train_test_split
# from sklearn.ensemble import RandomForestClassifier
# import joblib

# # Sample dataset
# data = {
#     'amount': [500, 1000, 2500, 5000, 10000, 20000],
#     'project_type': [1, 2, 1, 3, 2, 3],  # 1=Education, 2=Health, 3=Environment
#     'impact_level': ['Low', 'Medium', 'Medium', 'High', 'High', 'High']
# }

# df = pd.DataFrame(data)
# df['impact_level'] = df['impact_level'].map({'Low': 0, 'Medium': 1, 'High': 2})

# X = df[['amount', 'project_type']]
# y = df['impact_level']

# X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
# model = RandomForestClassifier()
# model.fit(X_train, y_train)

# joblib.dump(model, "impact_model.pkl")
# print("✅ Model trained and saved as impact_model.pkl")
